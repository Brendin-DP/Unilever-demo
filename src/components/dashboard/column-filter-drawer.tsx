"use client";

import { useMemo, useState } from "react";
import { Filter } from "lucide-react";

import { Checkbox } from "@/components/ui/checkbox";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { TalentColumn } from "@/lib/mock-db/columns";

type ColumnFilterDrawerProps = {
  columns: TalentColumn[];
  selectedIds: string[];
  onApply: (nextSelectedIds: string[]) => void;
};

export function ColumnFilterDrawer({ columns, selectedIds, onApply }: ColumnFilterDrawerProps) {
  const optionalColumns = useMemo(
    () => columns.filter((column) => column.toggleable),
    [columns],
  );

  const [open, setOpen] = useState(false);
  const [draftSelectedIds, setDraftSelectedIds] = useState<string[]>(selectedIds);

  const allSelected = optionalColumns.every((column) => draftSelectedIds.includes(column.id));

  function syncDraft() {
    setDraftSelectedIds(selectedIds);
  }

  function toggleOne(id: string, checked: boolean) {
    setDraftSelectedIds((previous) => {
      if (checked) {
        return Array.from(new Set([...previous, id]));
      }
      return previous.filter((value) => value !== id);
    });
  }

  function toggleAll(checked: boolean) {
    if (checked) {
      setDraftSelectedIds(optionalColumns.map((column) => column.id));
      return;
    }
    setDraftSelectedIds([]);
  }

  return (
    <Sheet
      open={open}
      onOpenChange={(nextOpen) => {
        if (nextOpen) {
          syncDraft();
        }
        setOpen(nextOpen);
      }}
    >
      <SheetTrigger
        className="inline-flex h-9 items-center justify-center gap-2 rounded-sm border border-[#d5d8e4] bg-white px-4 py-2 text-sm font-medium text-[#1f2b5b] shadow-xs transition-colors hover:bg-[#f5f7ff]"
      >
        <Filter className="h-4 w-4" />
        Column Filter
      </SheetTrigger>
      <SheetContent className="w-[420px] gap-0 border-l border-[#e1e5f0] bg-white p-0 sm:w-[420px]">
        <SheetHeader className="border-b border-[#edf0f7] px-5 py-4">
          <SheetTitle className="text-base font-semibold text-[#1f2b5b]">Column Filter</SheetTitle>
          <SheetDescription className="text-xs text-slate-500">
            Choose the columns you want to see
          </SheetDescription>
        </SheetHeader>

        <div className="flex h-[calc(100vh-176px)] flex-col overflow-y-auto px-5 py-4">
          <label className="mb-3 flex items-center gap-2 border-b border-[#edf0f7] pb-3 text-sm font-semibold text-[#1f2b5b]">
            <Checkbox
              checked={allSelected}
              onCheckedChange={(value) => toggleAll(Boolean(value))}
            />
            Select all
          </label>

          <div className="space-y-1.5">
            {optionalColumns.map((column) => (
              <label
                key={column.id}
                className="flex items-center gap-2 rounded-sm px-2 py-1.5 text-sm text-slate-700 hover:bg-[#f6f8ff]"
              >
              <Checkbox
                checked={draftSelectedIds.includes(column.id)}
                onCheckedChange={(value) => toggleOne(column.id, Boolean(value))}
              />
              {column.label}
              </label>
            ))}
          </div>
        </div>

        <SheetFooter className="flex-row justify-end gap-2 border-t border-[#edf0f7] bg-white px-5 py-3 sm:justify-end">
          <Button
            variant="outline"
            onClick={() => {
              syncDraft();
              setOpen(false);
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={() => {
              onApply(draftSelectedIds);
              setOpen(false);
            }}
          >
            Apply Filters
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
