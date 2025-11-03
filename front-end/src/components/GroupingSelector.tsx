import { useState } from 'react';
import type {GroupField} from "../interface/Aggregate.ts";

const fields = ['project', 'employee', 'date'];

interface GroupingSelectorProps { onChange: (groups: GroupField[]) => void; }

const GroupingSelector = ({ onChange }: GroupingSelectorProps)  => {
    const [selected, setSelected] = useState<string[]>([]);

    const addField = (field: string) => {
        if (!selected.includes(field)) {
            const newGroups: GroupField[] = [...selected, field] as GroupField[];
            setSelected(newGroups);
            onChange(newGroups);
        }
    };

    return (
        <div className="w-full inline-flex justify-items-center pb-10">
            <div className="flex w-full justify-end">
                <label className="text-xl">Select groups (order matters):</label>
            </div>
            <div className="w-full ">
                {fields.map(field => <button key={field} onClick={() => addField(field)} className="mx-5 pl-2 pr-2 bg-blue-100 border-2 border-blue-50 rounded-sm rounded-none">{field}</button>)}
                <button onClick={() => { setSelected([]); onChange([]); }} className="bg-red-200 border-2 border-red-100 rounded-sm pr-2 pl-2">Clear</button>
            </div>
        </div>
    );
};

export default GroupingSelector;