"use client";

import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { Copy, Search } from "lucide-react";
import useSensorRegistry from "@/hooks/useSensorRegistry";

export default function SensorsPage() {
  const { getSensors, registerSensor } = useSensorRegistry();
  const [sensorId, setSensorId] = useState("");
  const [publicKey, setPublicKey] = useState("");
  const [query, setQuery] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [rows, setRows] = useState<{ sensorId: string; publicKey: string; registered: boolean }[]>([]);
  const [loading, setLoading] = useState(true);

  const filtered = useMemo(() => rows.filter(r => r.sensorId.toLowerCase().includes(query.toLowerCase()) || r.publicKey.toLowerCase().includes(query.toLowerCase())), [rows, query]);

  const load = async () => {
    setLoading(true);
    try {
      const list = await getSensors();
      setRows(list);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sensorId || !publicKey) return;
    if (rows.some(r => r.sensorId === sensorId)) {
      toast.error("Sensor already registered");
      return;
    }
    setSubmitting(true);
    const t = toast.loading("Registering sensor…");
    try {
      const tx = await registerSensor(sensorId, publicKey);
      const txHash = (tx as any)?.hash || "0x";
      toast.success(`Registered. Tx: ${txHash.slice(0,10)}…`);
      setSensorId("");
      setPublicKey("");
      await load();
    } catch (err: any) {
      toast.error(err?.message || "Failed to register sensor");
    } finally {
      toast.dismiss(t);
      setSubmitting(false);
    }
  };

  const copy = async (text: string) => {
    await navigator.clipboard.writeText(text);
    toast.success("Copied");
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Sensor Registry</h1>

      <form onSubmit={onSubmit} className="rounded-xl border bg-card p-4 md:p-5 shadow-sm space-y-3">
        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="text-sm">Sensor ID</label>
            <input value={sensorId} onChange={(e) => setSensorId(e.target.value)} className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm" placeholder="A12" />
          </div>
          <div>
            <label className="text-sm">Public Key</label>
            <input value={publicKey} onChange={(e) => setPublicKey(e.target.value)} className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm" placeholder="0xPublicKey" />
          </div>
        </div>
        <button disabled={!sensorId || !publicKey || submitting} className="inline-flex items-center justify-center rounded-md border bg-primary text-primary-foreground px-4 py-2 text-sm disabled:opacity-50">{submitting ? "Submitting…" : "Register Sensor"}</button>
      </form>

      <div className="rounded-xl border bg-card p-4 md:p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search sensors…" className="flex-1 rounded-md border bg-background px-3 py-2 text-sm" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-muted-foreground">
              <tr>
                <th className="py-2">Sensor ID</th>
                <th className="py-2">Public Key</th>
                <th className="py-2">Status</th>
                <th className="py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td className="py-3" colSpan={4}>Loading…</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td className="py-3" colSpan={4}>No sensors</td></tr>
              ) : (
                filtered.map((r) => (
                  <tr key={r.sensorId} className="border-t">
                    <td className="py-2">{r.sensorId}</td>
                    <td className="py-2 font-mono text-xs break-all">{r.publicKey}</td>
                    <td className="py-2">{r.registered ? "Registered" : "Unregistered"}</td>
                    <td className="py-2">
                      <button onClick={() => copy(r.publicKey)} className="inline-flex items-center gap-1 text-xs underline"><Copy className="h-3 w-3" /> Copy</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}


