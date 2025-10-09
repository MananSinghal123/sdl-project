"use client";

import { useEffect, useMemo, useState } from "react";
import useProjectRegistry from "@/hooks/useProjectRegistry";

export default function ExplorerPage() {
  const { getProjects } = useProjectRegistry();
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ type: "", location: "" });
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const load = async () => {
    setLoading(true);
    try {
      setRows(await getProjects());
    } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => rows.filter(r => {
    const meta: any = r.meta || {};
    const okType = !filters.type || (meta.projectType || "").toLowerCase().includes(filters.type.toLowerCase());
    const okLoc = !filters.location || (meta.location || "").toLowerCase().includes(filters.location.toLowerCase());
    return okType && okLoc;
  }), [rows, filters]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageRows = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Project Explorer</h1>

      <div className="rounded-xl border bg-card p-4 md:p-5 shadow-sm grid sm:grid-cols-2 gap-3">
        <div>
          <label className="text-sm">Project Type</label>
          <input value={filters.type} onChange={(e) => setFilters({ ...filters, type: e.target.value })} className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="text-sm">Location</label>
          <input value={filters.location} onChange={(e) => setFilters({ ...filters, location: e.target.value })} className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm" />
        </div>
      </div>

      <div className="rounded-xl border bg-card p-4 md:p-5 shadow-sm">
        <div className="text-sm text-muted-foreground mb-3">Projects</div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-muted-foreground">
              <tr>
                <th className="py-2">Project ID</th>
                <th className="py-2">Owner</th>
                <th className="py-2">Type</th>
                <th className="py-2">Location</th>
                <th className="py-2">Verified CO₂</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td className="py-3" colSpan={5}>Loading…</td></tr>
              ) : pageRows.length === 0 ? (
                <tr><td className="py-3" colSpan={5}>No projects</td></tr>
              ) : (
                pageRows.map((p: any) => (
                  <tr key={p.id} className="border-t">
                    <td className="py-2">{p.id}</td>
                    <td className="py-2">{p.owner}</td>
                    <td className="py-2">{p.meta?.projectType || "-"}</td>
                    <td className="py-2">{p.meta?.location || "-"}</td>
                    <td className="py-2">{p.meta?.verifiedCo2 || 0} tCO₂</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between mt-3 text-sm">
          <div>Page {page} / {totalPages}</div>
          <div className="space-x-2">
            <button disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))} className="underline disabled:opacity-50">Prev</button>
            <button disabled={page >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))} className="underline disabled:opacity-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}


