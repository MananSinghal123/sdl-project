"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FolderKanban, Cpu, Database, BadgeCheck, FileSearch, ShieldCheck } from "lucide-react";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/sensors", label: "Sensors", icon: Cpu },
  { href: "/data", label: "Data", icon: Database },
  { href: "/credits", label: "Credits", icon: BadgeCheck },
  { href: "/marketplace", label: "Marketplace", icon: BadgeCheck },
  { href: "/portfolio", label: "Portfolio", icon: FolderKanban },
  { href: "/explorer", label: "Explorer", icon: FileSearch },
  { href: "/analytics", label: "Analytics", icon: Database },
  { href: "/audit", label: "Audit", icon: FileSearch },
  { href: "/admin", label: "Admin", icon: ShieldCheck },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex md:w-64 lg:w-72 flex-col border-r bg-background/60 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="h-14 flex items-center px-4 border-b font-semibold tracking-wide">Carbon DApp</div>
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground ${isActive ? "bg-accent text-accent-foreground" : "text-muted-foreground"}`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}


