"use client";

import { useMemo } from "react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, BarChart, Bar, CartesianGrid } from "recharts";

export default function AnalyticsPage() {
  // Mock time-series
  const days = Array.from({ length: 12 }).map((_, i) => ({ day: `D${i + 1}`, minted: Math.floor(Math.random() * 50), traded: Math.floor(Math.random() * 30), retired: Math.floor(Math.random() * 20) }));
  const leaderboard = useMemo(() => [
    { name: "0xAlice", held: 120, traded: 30, retired: 15 },
    { name: "0xBob", held: 90, traded: 45, retired: 22 },
    { name: "0xCarol", held: 70, traded: 10, retired: 5 },
  ], []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Analytics</h1>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="rounded-xl border bg-card p-4 md:p-5 shadow-sm">
          <div className="text-sm text-muted-foreground mb-3">Credits Minted</div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={days}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="minted" stroke="#22c55e" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border bg-card p-4 md:p-5 shadow-sm">
          <div className="text-sm text-muted-foreground mb-3">Credits Traded vs Retired</div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={days}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="traded" fill="#3b82f6" />
                <Bar dataKey="retired" fill="#94a3b8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="rounded-xl border bg-card p-4 md:p-5 shadow-sm">
        <div className="text-sm text-muted-foreground mb-3">Leaderboard</div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-muted-foreground">
              <tr>
                <th className="py-2">Address</th>
                <th className="py-2">Held</th>
                <th className="py-2">Traded</th>
                <th className="py-2">Retired</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((p) => (
                <tr key={p.name} className="border-t">
                  <td className="py-2">{p.name}</td>
                  <td className="py-2">{p.held}</td>
                  <td className="py-2">{p.traded}</td>
                  <td className="py-2">{p.retired}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}


