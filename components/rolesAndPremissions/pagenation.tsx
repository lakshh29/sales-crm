import React from "react";
import { Table } from "@tanstack/react-table";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props<TData> = {
  table: Table<TData>;
};

function Pagination<TData>({ table }: Props<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between px-4 py-2 border-t bg-white">
      {/* Rows per page selector */}
      <div className="flex items-center gap-2 text-sm">
        <span className="text-slate-600">Rows per page:</span>
        <select
          className="border rounded-md px-2 py-1 text-sm"
          value={table.getState().pagination.pageSize}
          onChange={(e) => {
            table.setPageSize(Number(e.target.value));
          }}
        >
          {[7, 10, 20, 50].map((pageSize) => (
            <option key={pageSize} value={pageSize}>
              {pageSize}
            </option>
          ))}
        </select>
      </div>

      {/* Page info */}
      <span className="text-sm text-slate-600">
        Page{" "}
        <strong>
          {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
        </strong>
      </span>

      {/* Navigation buttons */}
      <div className="flex items-center gap-1">
        <button
          className="px-3 py-1 rounded-md border bg-white hover:bg-slate-100 disabled:opacity-50"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          <ChevronLeft className="w-4 h-4"/>
        </button>
        <button
          className="px-3 py-1 rounded-md border bg-white hover:bg-slate-100 disabled:opacity-50"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default Pagination;
