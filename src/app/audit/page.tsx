"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import useAuditTrail from "@/hooks/useAuditTrail";

const TypeToColor: Record<string, string> = {
  ProjectRegistered: "bg-blue-500",
  ReadingVerified: "bg-green-500",
  CreditMinted: "bg-purple-500",
  Transfer: "bg-amber-500",
  Retirement: "bg-slate-500",
};

export default function AuditPage() {
  const { getAuditTrail } = useAuditTrail();
  const [tokenId, setTokenId] = useState<number | "">("");
  const [events, setEvents] = useState<{ type: string; at: number; actor: string; data?: string }[]>([]);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (tokenId === "") return;
    setLoading(true);
    try {
      const res = await getAuditTrail(Number(tokenId));
      setEvents(res);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Audit Trail Explorer</h1>

      <form onSubmit={onSubmit} className="rounded-xl border bg-card p-4 md:p-5 shadow-sm space-y-3">
        <div>
          <label className="text-sm">Token ID</label>
          <input type="number" value={tokenId} onChange={(e) => setTokenId(e.target.value === "" ? "" : Number(e.target.value))} className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm" />
        </div>
        <button disabled={tokenId === "" || loading} className="inline-flex items-center justify-center rounded-md border bg-primary text-primary-foreground px-4 py-2 text-sm disabled:opacity-50">{loading ? "Loading…" : "Load Trail"}</button>
      </form>

      <div className="rounded-xl border bg-card p-4 md:p-5 shadow-sm">
        <div className="text-sm text-muted-foreground mb-3">Lifecycle</div>
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
          <div className="space-y-4">
            {events.length === 0 ? (
              <div className="text-sm text-muted-foreground">No events yet</div>
            ) : (
              events.map((ev, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="relative pl-10">
                  <div className={`absolute left-2 top-2 h-4 w-4 rounded-full ${TypeToColor[ev.type] || "bg-gray-400"}`} />
                  <div className="rounded-md border bg-background p-3">
                    <div className="text-sm font-medium">{ev.type}</div>
                    <div className="text-xs text-muted-foreground">{new Date(ev.at * 1000).toLocaleString()} — {ev.actor}</div>
                    {ev.data ? <div className="text-xs mt-1">{ev.data}</div> : null}
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}


