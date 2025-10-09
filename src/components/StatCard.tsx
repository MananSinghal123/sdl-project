import { ReactNode } from "react";

type StatCardProps = {
  title: string;
  value: string | number;
  icon?: ReactNode;
  subtitle?: string;
};

export default function StatCard({ title, value, icon, subtitle }: StatCardProps) {
  return (
    <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-4 md:p-5 flex items-center gap-4">
      <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </div>
      <div className="flex-1">
        <div className="text-sm text-muted-foreground">{title}</div>
        <div className="text-2xl font-semibold tracking-tight">{value}</div>
        {subtitle ? <div className="text-xs text-muted-foreground mt-1">{subtitle}</div> : null}
      </div>
    </div>
  );
}


