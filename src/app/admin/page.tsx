"use client";

import { useEffect, useState } from "react";
import { useAccount } from "wagmi";

type Item = { id: number; title: string };

export default function AdminPage() {
  const { address } = useAccount();
  // Placeholder: treat any address as admin for UI testing
  const isAdmin = !!address;

  const [pendingProjects, setPendingProjects] = useState<Item[]>([]);
  const [pendingReadings, setPendingReadings] = useState<Item[]>([]);
  const [pendingCredits, setPendingCredits] = useState<Item[]>([]);

  useEffect(() => {
    setPendingProjects([{ id: 1, title: "Project #101" }]);
    setPendingReadings([{ id: 1, title: "Reading A12:42" }]);
    setPendingCredits([{ id: 1, title: "Mint Credit for #101" }]);
  }, []);

  const approve = (set: React.Dispatch<React.SetStateAction<Item[]>>, id: number) => set((v) => v.filter(i => i.id !== id));
  const reject = (set: React.Dispatch<React.SetStateAction<Item[]>>, id: number) => set((v) => v.filter(i => i.id !== id));

  if (!isAdmin) {
    return <div className="text-sm text-muted-foreground">Connect as admin to manage pending actions.</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Admin / Verifier Panel</h1>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="rounded-xl border bg-card p-4 md:p-5 shadow-sm">
          <div className="font-semibold mb-3">Pending Projects</div>
          <div className="space-y-2">
            {pendingProjects.length === 0 ? <div className="text-sm text-muted-foreground">None</div> : pendingProjects.map((p) => (
              <div key={p.id} className="flex items-center justify-between text-sm">
                <span>{p.title}</span>
                <div className="space-x-2">
                  <button onClick={() => approve(setPendingProjects, p.id)} className="underline">Approve</button>
                  <button onClick={() => reject(setPendingProjects, p.id)} className="underline">Reject</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border bg-card p-4 md:p-5 shadow-sm">
          <div className="font-semibold mb-3">Pending Readings</div>
          <div className="space-y-2">
            {pendingReadings.length === 0 ? <div className="text-sm text-muted-foreground">None</div> : pendingReadings.map((p) => (
              <div key={p.id} className="flex items-center justify-between text-sm">
                <span>{p.title}</span>
                <div className="space-x-2">
                  <button onClick={() => approve(setPendingReadings, p.id)} className="underline">Verify</button>
                  <button onClick={() => reject(setPendingReadings, p.id)} className="underline">Reject</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border bg-card p-4 md:p-5 shadow-sm">
          <div className="font-semibold mb-3">Pending Credit Requests</div>
          <div className="space-y-2">
            {pendingCredits.length === 0 ? <div className="text-sm text-muted-foreground">None</div> : pendingCredits.map((p) => (
              <div key={p.id} className="flex items-center justify-between text-sm">
                <span>{p.title}</span>
                <div className="space-x-2">
                  <button onClick={() => approve(setPendingCredits, p.id)} className="underline">Trigger Mint</button>
                  <button onClick={() => reject(setPendingCredits, p.id)} className="underline">Reject</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


