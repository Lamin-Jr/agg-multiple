import {useEffect, useMemo} from 'react';
import {
    useReactTable,
    getCoreRowModel,
    getExpandedRowModel,
    flexRender,
} from '@tanstack/react-table';
import type{ColumnDef, Row,}  from '@tanstack/react-table';
import { aggregate } from '../utils/aggregate';
import type {Activity} from "../interface/Activity.ts";


interface DataTableProps { data: Activity[]; groups: string[]; }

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
        initialState: { expanded: true }, // always open
    });


    const renderRow = (row: Row<any>, depth = 0) => (
        <>
            <tr key={row.id}>
                {row.getVisibleCells().map(cell => (
                    <td
                        key={cell.id}
                        style={{ paddingLeft: `${depth * 20}px` }}
                        className="border px-3 py-1"
                    >
                        {row.getCanExpand() && cell.column.id === groups[0] && (
                            <button
                                onClick={row.getToggleExpandedHandler()}
                                className="mr-1"
                            >
                                {row.getIsExpanded() ? '▼' : '▶'}
                            </button>
                        )}
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                ))}
            </tr>

            {row.getIsExpanded() &&
                row.subRows.map((sub: Row<any>) => renderRow(sub, depth + 1))}
        </>
    );

     useEffect(() => {

     }, [aggregatedData]);

    return (
        <table className="min-w-full border-collapse border">
            <thead className="bg-gray-100">
            {table.getHeaderGroups().map(hg => (
                <tr key={hg.id}>
                    {hg.headers.map(h => (
                        <th key={h.id} className="border px-3 py-2 text-left">
                            {h.isPlaceholder
                                ? null
                                : flexRender(h.column.columnDef.header, h.getContext())}
                        </th>
                    ))}
                </tr>
            ))}
            </thead>
            <tbody>
                   {table.getRowModel().rows.length === 0 ? (
                       <tr>
                           <td colSpan={columns.length} className="text-center py-4">
                               No data
                           </td>
                       </tr>
                   ) : (
                       table.getRowModel().rows.map(row => renderRow(row))
                   )}
            </tbody>
        </table>
    );
};

export default DataTable;