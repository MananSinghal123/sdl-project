"use client";

import { useEffect, useMemo, useState } from "react";
import { DonutChart } from "@/components/Chart";
import { useCarbonNFT } from "@/hooks/useCarbonNFT";
import { ipfsToHttp } from "@/lib/ipfs";

export default function PortfolioPage() {
  const { getOwnedCredits } = useCarbonNFT();
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try { setRows(await getOwnedCredits()); } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const active = rows.filter(r => r.status === "Active").length;
  const retired = rows.filter(r => r.status === "Retired").length;
  const donutData = useMemo(() => ([
    { name: "Active", value: active, color: "#22c55e" },
    { name: "Retired", value: retired, color: "#94a3b8" },
  ]), [active, retired]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Portfolio</h1>

      <DonutChart data={donutData} />

      <div className="rounded-xl border bg-card p-4 md:p-5 shadow-sm">
        <div className="text-sm text-muted-foreground mb-3">My NFTs</div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-muted-foreground">
              <tr>
                <th className="py-2">Token ID</th>
                <th className="py-2">Project ID</th>
                <th className="py-2">Amount</th>
                <th className="py-2">Metadata</th>
                <th className="py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td className="py-3" colSpan={5}>Loading…</td></tr>
              ) : rows.length === 0 ? (
                <tr><td className="py-3" colSpan={5}>No credits</td></tr>
              ) : (
                rows.map((c) => (
                  <tr key={c.tokenId} className="border-t">
                    <td className="py-2">{c.tokenId}</td>
                    <td className="py-2">{c.projectId}</td>
                    <td className="py-2">{c.amountTons} tCO₂</td>
                    <td className="py-2"><a className="underline" href={ipfsToHttp(c.metadataURI)} target="_blank" rel="noreferrer">{c.metadataURI}</a></td>
                    <td className="py-2">{c.status}</td>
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


