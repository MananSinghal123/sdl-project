"use client";

import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { useCarbonNFT } from "@/hooks/useCarbonNFT";
import { getEtherscanTxUrl } from "@/lib/utils";
import { ipfsToHttp, resolveIpfsJson } from "@/lib/ipfs";

export default function MarketplacePage() {
  const { getMarketplaceListings, listCredit, buyCredit, cancelListing } = useCarbonNFT();
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ type: "", location: "", minCo2: "" });
  const [sortBy, setSortBy] = useState<"price" | "co2">("price");

  const load = async () => {
    setLoading(true);
    try {
      const list = await getMarketplaceListings();
      // best-effort metadata
      const withMeta = await Promise.all(list.map(async (i) => {
        const meta = await resolveIpfsJson<any>(i.metadataURI);
        return { ...i, meta };
      }));
      setRows(withMeta);
    } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => rows.filter(r => {
    const okType = !filters.type || r.meta?.projectType?.toLowerCase().includes(filters.type.toLowerCase());
    const okLoc = !filters.location || r.meta?.location?.toLowerCase().includes(filters.location.toLowerCase());
    const okCo2 = !filters.minCo2 || r.amountTons >= Number(filters.minCo2);
    return okType && okLoc && okCo2;
  }).sort((a, b) => sortBy === "price" ? Number(a.priceWei - b.priceWei) : a.amountTons - b.amountTons), [rows, filters, sortBy]);

  const onList = async (tokenId: number, priceEth: string) => {
    const priceWei = BigInt(Math.floor(parseFloat(priceEth || "0") * 1e18));
    const t = toast.loading("Listing…");
    try {
      const tx = await listCredit(tokenId, priceWei);
      const txHash = (tx as any)?.hash || "0x";
      toast.success(<a href={getEtherscanTxUrl(txHash)} target="_blank" rel="noreferrer" className="underline">Listed</a>);
      await load();
    } catch (e: any) { toast.error(e?.message || "List failed"); } finally { toast.dismiss(t); }
  };

  const onBuy = async (tokenId: number) => {
    const t = toast.loading("Buying…");
    try {
      const tx = await buyCredit(tokenId);
      const txHash = (tx as any)?.hash || "0x";
      toast.success(<a href={getEtherscanTxUrl(txHash)} target="_blank" rel="noreferrer" className="underline">Purchased</a>);
      await load();
    } catch (e: any) { toast.error(e?.message || "Buy failed"); } finally { toast.dismiss(t); }
  };

  const onCancel = async (tokenId: number) => {
    const t = toast.loading("Cancelling…");
    try {
      const tx = await cancelListing(tokenId);
      const txHash = (tx as any)?.hash || "0x";
      toast.success(<a href={getEtherscanTxUrl(txHash)} target="_blank" rel="noreferrer" className="underline">Cancelled</a>);
      await load();
    } catch (e: any) { toast.error(e?.message || "Cancel failed"); } finally { toast.dismiss(t); }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Marketplace</h1>

      <div className="rounded-xl border bg-card p-4 md:p-5 shadow-sm grid sm:grid-cols-3 gap-3">
        <div>
          <label className="text-sm">Project Type</label>
          <input value={filters.type} onChange={(e) => setFilters({ ...filters, type: e.target.value })} className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="text-sm">Location</label>
          <input value={filters.location} onChange={(e) => setFilters({ ...filters, location: e.target.value })} className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="text-sm">Min CO₂</label>
          <input value={filters.minCo2} onChange={(e) => setFilters({ ...filters, minCo2: e.target.value })} className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm" />
        </div>
        <div className="sm:col-span-3">
          <label className="text-sm">Sort by</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm">
            <option value="price">Price</option>
            <option value="co2">CO₂ amount</option>
          </select>
        </div>
      </div>

      <div className="rounded-xl border bg-card p-4 md:p-5 shadow-sm">
        <div className="text-sm text-muted-foreground mb-3">Listings</div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-muted-foreground">
              <tr>
                <th className="py-2">Token ID</th>
                <th className="py-2">Project ID</th>
                <th className="py-2">CO₂</th>
                <th className="py-2">Metadata</th>
                <th className="py-2">Seller</th>
                <th className="py-2">Price (wei)</th>
                <th className="py-2">Status</th>
                <th className="py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td className="py-3" colSpan={8}>Loading…</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td className="py-3" colSpan={8}>No listings</td></tr>
              ) : (
                filtered.map((l) => (
                  <tr key={l.tokenId} className="border-t">
                    <td className="py-2">{l.tokenId}</td>
                    <td className="py-2">{l.projectId}</td>
                    <td className="py-2">{l.amountTons} tCO₂</td>
                    <td className="py-2"><a className="underline" href={ipfsToHttp(l.metadataURI)} target="_blank" rel="noreferrer">{l.metadataURI}</a></td>
                    <td className="py-2">{l.seller}</td>
                    <td className="py-2">{String(l.priceWei)}</td>
                    <td className="py-2">{l.status}</td>
                    <td className="py-2 space-x-2">
                      <button onClick={() => onList(l.tokenId, prompt("Price in ETH?", "0.001") || "0")} className="text-xs underline">List</button>
                      <button onClick={() => onBuy(l.tokenId)} className="text-xs underline">Buy</button>
                      <button onClick={() => onCancel(l.tokenId)} className="text-xs underline">Cancel</button>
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


