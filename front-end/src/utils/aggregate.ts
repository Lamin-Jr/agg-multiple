import { parseISO } from 'date-fns';
import { formatInTimeZone } from 'date-fns-tz';
import _ from 'lodash';
import type {Activity} from "../interface/Activity.ts";

type Nested = number | {[key:string]:number | Nested};

const keyMap: { [key: string]: string } = {
    project: 'project.name',
    employee: 'employee.name',
    date: 'date',
};

const buildNested = (items: Activity[], fields: string[]): Nested => {
    if (!fields.length) {
        return _.sumBy(items, 'hours');
    }

    const [field, ...rest] = fields;
    const grouped = _.groupBy(items, keyMap[field]);

    const result: { [key: string] : Nested } = {};
    for (const [gkey, subs] of Object.entries(grouped)) {
        const key = field === 'date' ? formatInTimeZone(parseISO(gkey), 'Europe/Rome', 'dd MMM yyyy') : gkey;
        result[key] = buildNested(subs, rest);
    }

    return result;
};

const getTotal = (node: any): number => {
    if (typeof node === 'number') return node;
    return _.sum(Object.values(node).map(getTotal));
};

const flattenNested = (obj: any, groups: string[], level = 0, currentRow: { [key: string]: any } = {}): any[] => {
    if (level === groups.length) {
        return [{ ...currentRow, hours: obj }];
    }

    let result: any[] = [];
    const sortedKeys = _.sortBy(Object.keys(obj), (k) => getTotal(obj[k])).reverse();
    for (const key of sortedKeys) {
        const sub = obj[key];
        const newRow = { ...currentRow, [groups[level]]: key };
        result = result.concat(flattenNested(sub, groups, level + 1, newRow));
    }
    return result;
};

export function aggregate(data: Activity[], groups: string[]): any[] {
    if (!groups.length) {
        return data.map((item) => ({
            project: item.project.name,
            employee: item.employee.name,
            date: formatInTimeZone(parseISO(item.date), 'Europe/Rome', 'dd MMM yyyy'),
            hours: item.hours,
        }));
    }

    const nested = buildNested(data, groups);
    return flattenNested(nested, groups);
}