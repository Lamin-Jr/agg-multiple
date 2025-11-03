import {useMemo} from 'react';
import {
    useReactTable,
    getCoreRowModel,
    getExpandedRowModel,
    flexRender,
} from '@tanstack/react-table';
import type{ColumnDef}  from '@tanstack/react-table';
import { aggregate } from '../utils/aggregate';
import type {Activity} from "../interface/Index";
import type {GroupField} from "../interface/Aggregate.ts";


interface DataTableProps { data: Activity[]; groups: GroupField[]; }

 const DataTable = ({ data, groups }: DataTableProps) => {

    const aggregatedData = useMemo(() => aggregate(data, groups), [data, groups]);

    const columns: ColumnDef<{accessorKey: string, header:string}>[] = useMemo(() => {

        const base = [
            { accessorKey: 'project', header: 'Project' },
            { accessorKey: 'employee', header: 'Employee' },
            { accessorKey: 'date', header: 'Date' },
            { accessorKey: 'hours', header: 'Hours' },
        ];


        if (groups.length > 0) {
            const groupCols = groups.map(g => ({
                accessorKey: g,
                header: g.charAt(0).toUpperCase() + g.slice(1),
            }));
            return [...groupCols, { accessorKey: 'hours', header: 'Hours' }];
        }

        return base;
    }, [groups]);


    const table = useReactTable({
        data: aggregatedData,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getExpandedRowModel: getExpandedRowModel(),
        initialState: { expanded: true },
    });

     return (
         <div className="overflow-x-auto">
             <table className="w-4/5 mx-auto border-collapse border border-gray-300">
                 <thead className="bg-gray-100">
                 {table.getHeaderGroups().map((headerGroup) => (
                     <tr key={headerGroup.id}>
                         {headerGroup.headers.map((header) => (
                             <th key={header.id} className="border border-gray-300 px-3 py-2 text-left">
                                 {header.isPlaceholder
                                     ? null
                                     : flexRender(header.column.columnDef.header, header.getContext())}
                             </th>
                         ))}
                     </tr>
                 ))}
                 </thead>
                 <tbody>
                 {table.getRowModel().rows.length === 0 ? (
                     <tr>
                         <td colSpan={columns.length} className="border border-gray-300 text-center py-4">
                             No data
                         </td>
                     </tr>
                 ) : (
                     table.getRowModel().rows.map((row) => (
                         <tr key={row.id}>
                             {row.getVisibleCells().map((cell) => (
                                 <td key={cell.id} className="border border-gray-300 px-3 py-1">
                                     {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                 </td>
                             ))}
                         </tr>
                     ))
                 )}
                 </tbody>
             </table>
         </div>
     );
};

export default DataTable;