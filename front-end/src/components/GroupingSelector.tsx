import { useState } from 'react';

const fields = ['project', 'employee', 'date'];

interface GroupingSelectorProps { onChange: (groups: string[]) => void; }

const GroupingSelector = ({ onChange }: GroupingSelectorProps)  => {
    const [selected, setSelected] = useState<string[]>([]);

    const addField = (field: string) => {
        if (!selected.includes(field)) {
            const newGroups = [...selected, field];
            setSelected(newGroups);
            onChange(newGroups);
        }
    };

    return (
        <div>
            <label>Select groups (order matters):</label>
            {fields.map(f => <button key={f} onClick={() => addField(f)} className="mx-2">{f}</button>)}
            <button onClick={() => { setSelected([]); onChange([]); }}>Clear</button>
        </div>
    );
};

export default GroupingSelector;