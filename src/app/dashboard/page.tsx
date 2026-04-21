"use client";

import { useEffect, useMemo, useState } from "react";
import { Columns3, Funnel, LogOut, Search, Settings, Users } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { ColumnFilterDrawer } from "@/components/dashboard/column-filter-drawer";
import { TalentTable } from "@/components/dashboard/talent-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { clearSession, readSession } from "@/lib/auth/session";
import {
  defaultVisibleColumnIds,
  lockedColumnIds,
  talentColumns,
} from "@/lib/mock-db/columns";
import { mockDb } from "@/lib/mock-db/data";

export default function DashboardPage() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [isAuthed, setIsAuthed] = useState<boolean | null>(null);
  const [optionalVisibleIds, setOptionalVisibleIds] = useState<string[]>(
    defaultVisibleColumnIds.filter((id) => !lockedColumnIds.includes(id)),
  );

  useEffect(() => {
    const session = readSession();
    if (!session) {
      setIsAuthed(false);
      router.replace("/login");
      return;
    }
    setIsAuthed(true);
  }, [router]);

  const visibleColumnIds = useMemo(
    () => Array.from(new Set([...lockedColumnIds, ...optionalVisibleIds])),
    [optionalVisibleIds],
  );

  const visibleColumns = useMemo(
    () => talentColumns.filter((column) => visibleColumnIds.includes(column.id)),
    [visibleColumnIds],
  );

  const filteredRows = useMemo(() => {
    if (!searchTerm.trim()) {
      return mockDb.rows;
    }

    const lowered = searchTerm.toLowerCase();
    return mockDb.rows.filter((row) =>
      visibleColumns.some((column) => {
        const value = row[column.id];
        return String(value).toLowerCase().includes(lowered);
      }),
    );
  }, [searchTerm, visibleColumns]);

  if (isAuthed !== true) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#f8f9fd]">
      <aside className="fixed left-0 top-0 flex h-screen w-64 flex-col border-r border-[#dfe3ef] bg-[#eceff8]">
        <div className="flex h-16 items-center border-b border-[#dfe3ef] px-5">
          <Image src="/unilever-logged-in.png" alt="Unilever logo" width={154} height={28} priority />
        </div>
        <nav className="space-y-1.5 px-3 py-4 text-sm">
          <button className="flex w-full items-center gap-2.5 rounded-lg bg-[#dfe6fb] px-4 py-2.5 text-left font-medium text-[#1f2b5b]">
            <Users className="h-4 w-4" />
            Talent Explorer
          </button>
          <button className="flex w-full items-center gap-2.5 rounded-lg px-4 py-2.5 text-left text-[#4a5478] hover:bg-[#e6ebfb]">
            <Settings className="h-4 w-4" />
            Employee Admins
          </button>
        </nav>
        <button
          className="mt-auto mx-3 mb-4 flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#4a5478] hover:bg-[#e6ebfb]"
          onClick={() => {
            clearSession();
            router.push("/login");
          }}
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </aside>

      <main className="ml-64 overflow-x-hidden p-5 lg:p-6">
        <header className="sticky top-0 z-20 -mx-5 mb-4 border-b border-[#e6e9f3] bg-[#f8f9fd] px-5 py-3 lg:-mx-6 lg:px-6">
          <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-lg font-semibold text-[#1f2b5b]">Talent Dashboard</h1>
            <div className="ml-auto flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-slate-500" />
              <Input
                placeholder="Search by name, division..."
                className="h-9 w-72 rounded-sm border-[#d7dbe8] bg-white pl-8"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </div>
            <Button variant="outline" size="icon" className="h-9 w-9 border-[#d7dbe8]">
              <Funnel className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-9 w-9 border-[#d7dbe8]">
              <Columns3 className="h-4 w-4" />
            </Button>
            <ColumnFilterDrawer
              columns={talentColumns}
              selectedIds={optionalVisibleIds}
              onApply={setOptionalVisibleIds}
            />
          </div>
          </div>
        </header>

        <div className="mb-3 flex items-center justify-end">
          <Button variant="outline" size="sm" className="h-9 border-[#d7dbe8]">
            Sort: Alphabetical
          </Button>
        </div>

        <p className="mb-2 text-sm text-slate-600">1-X of {filteredRows.length} results</p>

        <div className="w-full">
          <TalentTable columns={visibleColumns} rows={filteredRows} />
        </div>
      </main>
    </div>
  );
}
