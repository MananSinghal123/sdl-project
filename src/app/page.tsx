"use client";

import { motion } from "framer-motion";
import { Leaf, Activity, Coins, Archive } from "lucide-react";
import StatCard from "@/components/StatCard";
import { DonutChart } from "@/components/Chart";

export default function Home() {
  const stats = [
    { title: "Registered Projects", value: 128, icon: <Leaf className="h-5 w-5" /> },
    { title: "Verified Readings", value: 5421, icon: <Activity className="h-5 w-5" /> },
    { title: "Credits Minted", value: 23190, icon: <Coins className="h-5 w-5" /> },
    { title: "Credits Retired", value: 9820, icon: <Archive className="h-5 w-5" /> },
  ];

  const donutData = [
    { name: "Active", value: 23190 - 9820, color: "#22c55e" },
    { name: "Retired", value: 9820, color: "#94a3b8" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s, idx) => (
          <motion.div key={s.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}>
            <StatCard title={s.title} value={s.value.toLocaleString()} icon={s.icon} />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <DonutChart data={donutData} />
        <div className="rounded-xl border bg-card p-4 md:p-5 shadow-sm">
          <div className="text-sm text-muted-foreground mb-3">Recent Activity</div>
          <div className="space-y-3 text-sm text-muted-foreground">
            <div>Minted 1,000 credits for Project #102</div>
            <div>Sensor A12 submitted 50 readings</div>
            <div>Verifier approved Project #87</div>
            <div>Retired 250 credits by 0x...abC</div>
          </div>
        </div>
      </div>
    </div>
  );
}
