import {parseISO} from 'date-fns';
import {formatInTimeZone} from 'date-fns-tz';
import _ from 'lodash';
import type {Activity} from "../interface/Index.ts";
import type {GroupField, Nested} from "../interface/Aggregate.ts";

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

const getTotal = (node: Nested): number => {
    if (typeof node === 'number') return node;
    return _.sum(Object.values(node).map(getTotal));
};

const flattenNested = (obj: Nested, groups: GroupField[], level = 0, currentRow: Partial<Record<GroupField, string>> = {}): (Partial<Record<GroupField, string>> & {
    hours: number
})[] => {
    if (level === groups.length) {
        return [{...currentRow, hours: obj as number}];
    }

    let result: (Partial<Record<GroupField, string>> & { hours: number })[] = [];
    const sortedKeys = _.sortBy(Object.keys(obj as { [key: string]: Nested }), (k) => getTotal((obj as {
        [key: string]: Nested
    })[k])).reverse();
    for (const key of sortedKeys) {
        const sub = (obj as { [key: string]: Nested })[key];
        const newRow = {...currentRow, [groups[level]]: key};
        result = result.concat(flattenNested(sub, groups, level + 1, newRow));
    }
    return result;
};

export function aggregate(data: Activity[], groups: GroupField[]): Record<string, string | number>[] {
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