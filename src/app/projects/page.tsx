"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { ExternalLink, Plus } from "lucide-react";
import useProjectRegistry, { type Project } from "@/hooks/useProjectRegistry";
import { getEtherscanTxUrl } from "@/lib/utils";

export default function ProjectsPage() {
  const { registerProject, getProjects } = useProjectRegistry();
  const [metadataURI, setMetadataURI] = useState("");
  const [sensorKeys, setSensorKeys] = useState<string[]>([""]);
  const [submitting, setSubmitting] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const addKey = () => setSensorKeys((prev) => [...prev, ""]);
  const updateKey = (idx: number, v: string) => setSensorKeys((prev) => prev.map((k, i) => (i === idx ? v : k)));

  const canSubmit = useMemo(() => metadataURI.startsWith("ipfs://") && sensorKeys.filter(Boolean).length > 0, [metadataURI, sensorKeys]);

  const load = async () => {
    setLoading(true);
    try {
      const list = await getProjects();
      setProjects(list);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitting(true);
    const t = toast.loading("Submitting project…");
    try {
      const tx = await registerProject(metadataURI, sensorKeys.filter(Boolean));
      const txHash = (tx as any)?.hash || "0x";
      toast.success(
        <a href={getEtherscanTxUrl(txHash)} target="_blank" rel="noreferrer" className="underline">
          Project submitted. View on Etherscan
        </a>
      );
      setMetadataURI("");
      setSensorKeys([""]);
      await load();
    } catch (err: any) {
      toast.error(err?.message || "Failed to submit project");
    } finally {
      toast.dismiss(t);
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Project Registry</h1>

      <motion.form onSubmit={onSubmit} className="rounded-xl border bg-card p-4 md:p-5 shadow-sm space-y-3" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <div className="text-sm text-muted-foreground">Register new project</div>
        <div className="grid gap-3">
          <div>
            <label className="text-sm">Project Metadata IPFS URI</label>
            <input value={metadataURI} onChange={(e) => setMetadataURI(e.target.value)} className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm" placeholder="ipfs://..." />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <label className="text-sm">Sensor Public Keys</label>
              <button type="button" onClick={addKey} className="text-sm inline-flex items-center gap-1 underline"><Plus className="h-4 w-4" /> Add</button>
            </div>
            <div className="space-y-2 mt-1">
              {sensorKeys.map((k, idx) => (
                <input key={idx} value={k} onChange={(e) => updateKey(idx, e.target.value)} className="w-full rounded-md border bg-background px-3 py-2 text-sm" placeholder="0xPublicKey" />
              ))}
            </div>
          </div>
          <div>
            <button disabled={!canSubmit || submitting} className="inline-flex items-center justify-center rounded-md border bg-primary text-primary-foreground px-4 py-2 text-sm disabled:opacity-50">
              {submitting ? "Submitting…" : "Register Project"}
            </button>
          </div>
        </div>
      </motion.form>

      <div className="rounded-xl border bg-card p-4 md:p-5 shadow-sm">
        <div className="text-sm text-muted-foreground mb-3">Registered Projects</div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-muted-foreground">
              <tr>
                <th className="py-2">Project ID</th>
                <th className="py-2">Owner</th>
                <th className="py-2">Metadata URI</th>
                <th className="py-2">Sensors Linked</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td className="py-3" colSpan={4}>Loading…</td></tr>
              ) : projects.length === 0 ? (
                <tr><td className="py-3" colSpan={4}>No projects yet</td></tr>
              ) : (
                projects.map((p) => (
                  <tr key={p.id} className="border-t">
                    <td className="py-2">{p.id}</td>
                    <td className="py-2">{p.owner}</td>
                    <td className="py-2">
                      <a className="inline-flex items-center gap-1 underline" href={p.metadataURI.replace("ipfs://", "https://ipfs.io/ipfs/")} target="_blank" rel="noreferrer">
                        {p.metadataURI} <ExternalLink className="h-3 w-3" />
                      </a>
                    </td>
                    <td className="py-2">{p.sensorsLinked}</td>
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


