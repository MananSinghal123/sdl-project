"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useCarbonNFT } from "@/hooks/useCarbonNFT";
import { getEtherscanTxUrl } from "@/lib/utils";

export default function CreditsPage() {
  const { mintCredit, getOwnedCredits, transferCredit, retireCredit } = useCarbonNFT();
  const [projectId, setProjectId] = useState<number | "">("");
  const [recipient, setRecipient] = useState("");
  const [evidenceUris, setEvidenceUris] = useState<string[]>([""]);
  const [minting, setMinting] = useState(false);

  const [owned, setOwned] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [transferTokenId, setTransferTokenId] = useState<number | null>(null);
  const [transferTo, setTransferTo] = useState("");
  const [retireTokenId, setRetireTokenId] = useState<number | null>(null);
  const [retireReason, setRetireReason] = useState("");

  const addUri = () => setEvidenceUris((prev) => [...prev, ""]);
  const updateUri = (i: number, v: string) => setEvidenceUris((prev) => prev.map((u, idx) => (i === idx ? v : u)));

  const canMint = projectId !== "" && recipient && evidenceUris.filter(Boolean).length > 0;

  const load = async () => {
    setLoading(true);
    try {
      const list = await getOwnedCredits();
      setOwned(list);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const onMint = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canMint) return;
    setMinting(true);
    const t = toast.loading("Minting credit…");
    try {
      const tx = await mintCredit(Number(projectId), recipient, evidenceUris.filter(Boolean));
      const txHash = (tx as any)?.hash || "0x";
      toast.success(
        <a href={getEtherscanTxUrl(txHash)} target="_blank" rel="noreferrer" className="underline">Minted. View tx</a>
      );
      setProjectId(""); setRecipient(""); setEvidenceUris([""]);
      await load();
    } catch (err: any) {
      toast.error(err?.message || "Mint failed");
    } finally {
      toast.dismiss(t);
      setMinting(false);
    }
  };

  const onTransfer = async () => {
    if (!transferTokenId || !transferTo) return;
    const t = toast.loading("Transferring…");
    try {
      const tx = await transferCredit(transferTokenId, transferTo);
      const txHash = (tx as any)?.hash || "0x";
      toast.success(<a href={getEtherscanTxUrl(txHash)} target="_blank" rel="noreferrer" className="underline">Transferred</a>);
      setTransferTokenId(null); setTransferTo("");
      await load();
    } catch (err: any) {
      toast.error(err?.message || "Transfer failed");
    } finally { toast.dismiss(t); }
  };

  const onRetire = async () => {
    if (!retireTokenId) return;
    const t = toast.loading("Retiring…");
    try {
      const tx = await retireCredit(retireTokenId, retireReason);
      const txHash = (tx as any)?.hash || "0x";
      toast.success(<a href={getEtherscanTxUrl(txHash)} target="_blank" rel="noreferrer" className="underline">Retired</a>);
      setRetireTokenId(null); setRetireReason("");
      await load();
    } catch (err: any) {
      toast.error(err?.message || "Retire failed");
    } finally { toast.dismiss(t); }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Credit NFT Management</h1>

      <form onSubmit={onMint} className="rounded-xl border bg-card p-4 md:p-5 shadow-sm space-y-3">
        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="text-sm">Project ID</label>
            <input type="number" value={projectId} onChange={(e) => setProjectId(e.target.value === "" ? "" : Number(e.target.value))} className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="text-sm">Recipient</label>
            <input value={recipient} onChange={(e) => setRecipient(e.target.value)} className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm" placeholder="0x…" />
          </div>
          <div className="sm:col-span-2">
            <div className="flex items-center justify-between">
              <label className="text-sm">Evidence URIs</label>
              <button type="button" onClick={addUri} className="text-sm underline">Add</button>
            </div>
            <div className="space-y-2 mt-1">
              {evidenceUris.map((u, i) => (
                <input key={i} value={u} onChange={(e) => updateUri(i, e.target.value)} className="w-full rounded-md border bg-background px-3 py-2 text-sm" placeholder="ipfs://…" />
              ))}
            </div>
          </div>
        </div>
        <button disabled={!canMint || minting} className="inline-flex items-center justify-center rounded-md border bg-primary text-primary-foreground px-4 py-2 text-sm disabled:opacity-50">{minting ? "Minting…" : "Mint Credit"}</button>
      </form>

      <div className="rounded-xl border bg-card p-4 md:p-5 shadow-sm">
        <div className="text-sm text-muted-foreground mb-3">My Credits</div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-muted-foreground">
              <tr>
                <th className="py-2">Token ID</th>
                <th className="py-2">Project ID</th>
                <th className="py-2">Amount</th>
                <th className="py-2">Metadata</th>
                <th className="py-2">Status</th>
                <th className="py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td className="py-3" colSpan={6}>Loading…</td></tr>
              ) : owned.length === 0 ? (
                <tr><td className="py-3" colSpan={6}>No credits</td></tr>
              ) : (
                owned.map((c) => (
                  <tr key={c.tokenId} className="border-t">
                    <td className="py-2">{c.tokenId}</td>
                    <td className="py-2">{c.projectId}</td>
                    <td className="py-2">{c.amountTons} tCO₂</td>
                    <td className="py-2"><a className="underline" href={c.metadataURI.replace("ipfs://", "https://ipfs.io/ipfs/")} target="_blank" rel="noreferrer">{c.metadataURI}</a></td>
                    <td className="py-2">{c.status}</td>
                    <td className="py-2 space-x-2">
                      <button onClick={() => setTransferTokenId(c.tokenId)} className="text-xs underline">Transfer</button>
                      <button onClick={() => setRetireTokenId(c.tokenId)} className="text-xs underline">Retire</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {transferTokenId !== null && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
          <div className="rounded-xl border bg-card p-4 md:p-5 shadow-sm w-full max-w-md space-y-3">
            <div className="font-semibold">Transfer Credit</div>
            <input value={transferTo} onChange={(e) => setTransferTo(e.target.value)} className="w-full rounded-md border bg-background px-3 py-2 text-sm" placeholder="0xRecipient" />
            <div className="flex justify-end gap-2">
              <button onClick={() => setTransferTokenId(null)} className="text-sm underline">Cancel</button>
              <button onClick={onTransfer} className="text-sm rounded-md border bg-primary text-primary-foreground px-3 py-1.5">Transfer</button>
            </div>
          </div>
        </div>
      )}

      {retireTokenId !== null && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
          <div className="rounded-xl border bg-card p-4 md:p-5 shadow-sm w-full max-w-md space-y-3">
            <div className="font-semibold">Retire Credit</div>
            <input value={retireReason} onChange={(e) => setRetireReason(e.target.value)} className="w-full rounded-md border bg-background px-3 py-2 text-sm" placeholder="Reason (optional)" />
            <div className="flex justify-end gap-2">
              <button onClick={() => setRetireTokenId(null)} className="text-sm underline">Cancel</button>
              <button onClick={onRetire} className="text-sm rounded-md border bg-destructive text-destructive-foreground px-3 py-1.5">Retire</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


