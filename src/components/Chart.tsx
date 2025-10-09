"use client";

import { Pie, PieChart, Cell, ResponsiveContainer, Tooltip } from "recharts";

type DonutDatum = { name: string; value: number; color: string };

export function DonutChart({ data }: { data: DonutDatum[] }) {
  const total = data.reduce((acc, d) => acc + d.value, 0);
  return (
    <div className="rounded-xl border bg-card p-4 md:p-5 shadow-sm">
      <div className="text-sm text-muted-foreground mb-3">Credits Status</div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} innerRadius={60} outerRadius={90} paddingAngle={2} dataKey="value">
              {data.map((entry, idx) => (
                <Cell key={`cell-${idx}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip formatter={(v: number) => v.toLocaleString()} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 flex items-center gap-6 text-sm">
        {data.map((d) => (
          <div key={d.name} className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: d.color }} />
            <span>{d.name}</span>
            <span className="text-muted-foreground">{d.value.toLocaleString()}</span>
          </div>
        ))}
        <div className="ml-auto text-muted-foreground">Total: {total.toLocaleString()}</div>
      </div>
    </div>
  );
}


