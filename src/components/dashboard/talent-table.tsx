"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TalentColumn } from "@/lib/mock-db/columns";
import { TalentRow } from "@/lib/mock-db/data";

type TalentTableProps = {
  columns: TalentColumn[];
  rows: TalentRow[];
};

function renderValue(value: string | number | boolean | undefined) {
  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }
  if (value === undefined || value === null || value === "") {
    return "-";
  }
  return String(value);
}

export function TalentTable({ columns, rows }: TalentTableProps) {
  return (
    <div className="rounded-sm border border-[#d8dce8] bg-white">
      <div className="max-w-full overflow-x-auto overflow-y-hidden">
        <Table className="min-w-[2600px]">
          <TableHeader>
            <TableRow className="bg-[#0b25a6] hover:bg-[#0b25a6]">
              {columns.map((column) => (
                <TableHead
                  key={column.id}
                  className="h-15 border-r border-[#3c4fbd] px-4 text-sm font-semibold text-white last:border-r-0"
                >
                  {column.label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row, index) => (
              <TableRow key={`${row.workdayId}-${index}`} className="border-b border-[#e3e6ef]">
                {columns.map((column) => (
                  <TableCell
                    key={`${row.workdayId}-${column.id}`}
                    className="min-w-[160px] border-r border-[#eceef5] px-4 py-4 align-top text-sm leading-5 text-slate-700 last:border-r-0"
                  >
                    {renderValue(row[column.id])}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
