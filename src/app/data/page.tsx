"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import useDataStore from "@/hooks/useDataStore";
import { getEtherscanTxUrl } from "@/lib/utils";

export default function DataPage() {
  const { submitReading, getVerifiedReadings } = useDataStore();
  const [sensorId, setSensorId] = useState("");
  const [value, setValue] = useState<number | "">("");
  const [timestamp, setTimestamp] = useState<number>(() => Math.floor(Date.now() / 1000));
  const [nonce, setNonce] = useState("");
  const [signature, setSignature] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const list = await getVerifiedReadings();
      setRows(list);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sensorId || value === "" || !signature) return;
    setSubmitting(true);
    const t = toast.loading("Submitting reading…");
    try {
      const tx = await submitReading(sensorId, Number(value), timestamp, nonce, signature);
      const txHash = (tx as any)?.hash || "0x";
      toast.success(
        <a href={getEtherscanTxUrl(txHash)} target="_blank" rel="noreferrer" className="underline">
          Reading submitted. View tx
        </a>
      );
      setSensorId(""); setValue(""); setSignature(""); setNonce(""); setTimestamp(Math.floor(Date.now()/1000));
      await load();
    } catch (err: any) {
      toast.error(err?.message || "Reading rejected");
    } finally {
      toast.dismiss(t);
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Sensor Data Submissions</h1>

      <form onSubmit={onSubmit} className="rounded-xl border bg-card p-4 md:p-5 shadow-sm space-y-3">
        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="text-sm">Sensor ID</label>
            <input value={sensorId} onChange={(e) => setSensorId(e.target.value)} className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="text-sm">Value</label>
            <input type="number" value={value} onChange={(e) => setValue(e.target.value === "" ? "" : Number(e.target.value))} className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="text-sm">Timestamp</label>
            <input type="number" value={timestamp} onChange={(e) => setTimestamp(Number(e.target.value))} className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="text-sm">Nonce</label>
            <input value={nonce} onChange={(e) => setNonce(e.target.value)} className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm" />
          </div>
          <div className="sm:col-span-2">
            <label className="text-sm">Signature</label>
            <input value={signature} onChange={(e) => setSignature(e.target.value)} className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm font-mono" />
          </div>
        </div>
        <button disabled={!sensorId || value === "" || !signature || submitting} className="inline-flex items-center justify-center rounded-md border bg-primary text-primary-foreground px-4 py-2 text-sm disabled:opacity-50">{submitting ? "Submitting…" : "Submit Reading"}</button>
      </form>

      <div className="rounded-xl border bg-card p-4 md:p-5 shadow-sm">
        <div className="text-sm text-muted-foreground mb-3">Recent Verified Readings</div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-muted-foreground">
              <tr>
                <th className="py-2">Sensor ID</th>
                <th className="py-2">Value</th>
                <th className="py-2">Timestamp</th>
                <th className="py-2">Verified By</th>
                <th className="py-2">Reading Hash</th>
                <th className="py-2">Tx</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td className="py-3" colSpan={6}>Loading…</td></tr>
              ) : rows.length === 0 ? (
                <tr><td className="py-3" colSpan={6}>No readings</td></tr>
              ) : (
                rows.map((r) => (
                  <tr key={r.readingHash} className="border-t">
                    <td className="py-2">{r.sensorId}</td>
                    <td className="py-2">{r.value}</td>
                    <td className="py-2">{new Date(r.timestamp * 1000).toLocaleString()}</td>
                    <td className="py-2">{r.verifiedBy}</td>
                    <td className="py-2 font-mono text-xs break-all">{r.readingHash}</td>
                    <td className="py-2"><a className="underline" href={getEtherscanTxUrl(r.txHash)} target="_blank" rel="noreferrer">View</a></td>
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


