import * as React from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  type ColumnDef as TanstackColumnDef,
  type SortingState,
  type RowSelectionState,
} from '@tanstack/react-table';
import { ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/components/molecules/EmptyState';

export type { ColumnDef } from '@tanstack/react-table';

export interface DataTableProps<TData> {
  columns: TanstackColumnDef<TData, unknown>[];
  data: TData[];
  isLoading?: boolean;
  onRowClick?: (row: TData) => void;
  emptyMessage?: string;
  pageSize?: number;
  footerExtra?: React.ReactNode;
  selectable?: boolean;
  onSelectionChange?: (selectedRows: TData[]) => void;
  selectionKey?: string | number;
}

const checkboxStyle = { accentColor: 'hsl(var(--brand-primary))' };

function DataTable<TData>({
  columns,
  data,
  isLoading = false,
  onRowClick,
  emptyMessage = 'No hay datos para mostrar',
  pageSize: defaultPageSize = 10,
  footerExtra,
  selectable = false,
  onSelectionChange,
  selectionKey,
}: DataTableProps<TData>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [pagination, setPagination] = React.useState({
    pageIndex: 0,
    pageSize: defaultPageSize,
  });
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});

  const selectionColumn: TanstackColumnDef<TData, unknown> = {
    id: 'select',
    enableSorting: false,
    header: ({ table }) => (
      <input
        type="checkbox"
        style={checkboxStyle}
        className="cursor-pointer w-4 h-4"
        checked={table.getIsAllPageRowsSelected()}
        ref={(el) => {
          if (el) el.indeterminate = table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected();
        }}
        onChange={table.getToggleAllPageRowsSelectedHandler()}
        onClick={(e) => e.stopPropagation()}
      />
    ),
    cell: ({ row }) => (
      <input
        type="checkbox"
        style={checkboxStyle}
        className="cursor-pointer w-4 h-4"
        checked={row.getIsSelected()}
        onChange={row.getToggleSelectedHandler()}
        onClick={(e) => e.stopPropagation()}
      />
    ),
  };

  const resolvedColumns = selectable ? [selectionColumn, ...columns] : columns;

  const table = useReactTable({
    data,
    columns: resolvedColumns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    onRowSelectionChange: setRowSelection,
    enableRowSelection: selectable,
    manualPagination: false,
    pageCount: Math.ceil(data.length / pagination.pageSize),
    state: { sorting, pagination, rowSelection },
  });

  React.useEffect(() => {
    setRowSelection({});
  }, [selectionKey]);

  React.useEffect(() => {
    if (!onSelectionChange) return;
    const selected = Object.keys(rowSelection)
      .filter((key) => rowSelection[key])
      .map((key) => data[Number(key)])
      .filter((item): item is TData => item !== undefined);
    onSelectionChange(selected);
  }, [rowSelection, data, onSelectionChange]);

  const rows = table.getRowModel().rows;
  const totalRows = data.length;
  const { pageIndex, pageSize } = table.getState().pagination;
  const from = pageIndex * pageSize + 1;
  const to = Math.min((pageIndex + 1) * pageSize, totalRows);

  if (isLoading) {
    return (
      <div className="bg-background-surface rounded-lg shadow-sm border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-brand-secondary text-brand-text-on">
                {resolvedColumns.map((_, i) => (
                  <th key={i} className="px-4 py-3">
                    <Skeleton className="h-4 w-24 bg-white/20" />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="border-b border-border">
                  {resolvedColumns.map((_, j) => (
                    <td key={j} className="px-4 py-3">
                      <Skeleton className="h-4 w-full" />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background-surface rounded-lg shadow-sm border border-border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr
                key={headerGroup.id}
                className="bg-brand-secondary text-brand-text-on border-b border-brand-secondary"
              >
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className={cn(
                      'px-4 py-3 text-xs font-semibold uppercase tracking-wider whitespace-nowrap group',
                      header.column.getCanSort() ? 'cursor-pointer select-none hover:bg-white/10' : ''
                    )}
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    <div className="flex items-center gap-1">
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      {header.column.getCanSort() && (
                        <ArrowUpDown
                          size={12}
                          className={cn(
                            'transition-opacity',
                            header.column.getIsSorted()
                              ? 'text-white/80 opacity-100'
                              : 'text-white/40 opacity-0 group-hover:opacity-100'
                          )}
                        />
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {rows.length > 0 ? (
              rows.map((row) => (
                <tr
                  key={row.id}
                  className={cn(
                    'border-b border-border hover:bg-background-alt transition-colors',
                    onRowClick && 'cursor-pointer',
                    row.getIsSelected() && 'bg-brand-highlight'
                  )}
                  onClick={() => onRowClick?.(row.original)}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className="px-4 py-3 text-sm text-text-primary"
                      onClick={cell.column.id === 'select' ? (e) => e.stopPropagation() : undefined}
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={resolvedColumns.length}>
                  <EmptyState title={emptyMessage} />
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="px-4 py-3 border-t border-border bg-background-alt flex items-center justify-between">
        <div>{footerExtra}</div>
        <div className="flex items-center gap-4 text-xs text-text-secondary">
          <div className="flex items-center gap-2">
            <span>Filas por página</span>
            <select
              value={pageSize}
              onChange={(e) => table.setPageSize(Number(e.target.value))}
              className="border border-border rounded px-1 py-0.5 bg-background focus:outline-none focus:ring-1 focus:ring-ring cursor-pointer text-xs"
            >
              {[10, 20, 50].map((ps) => (
                <option key={ps} value={ps}>
                  {ps}
                </option>
              ))}
            </select>
          </div>
          {totalRows > 0 && (
            <span>
              {from}–{to} de {totalRows}
            </span>
          )}
          <div className="flex gap-1">
            <button
              className="p-1 hover:bg-background rounded disabled:opacity-50 transition-colors"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              className="p-1 hover:bg-background rounded disabled:opacity-50 transition-colors"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export { DataTable };
