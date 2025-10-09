"use client";

import WalletConnectButton from "@/components/WalletConnectButton";
import { useTheme } from "next-themes";
import { Moon, Sun, Wifi } from "lucide-react";
import { useEffect, useState } from "react";
import { useAccount, useChainId, useConfig } from "wagmi";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const chainId = useChainId();
  const config = useConfig();
  const chain = config.chains.find((c) => c.id === chainId);
  const { isConnected } = useAccount();
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    const update = () => setIsOnline(navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/60 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 items-center gap-3 px-4 md:px-6">
        <div className="ml-auto flex items-center gap-3">
          <div title={isOnline ? "Online" : "Offline"} className={`flex items-center text-sm ${isOnline ? "text-green-500" : "text-red-500"}`}>
            <Wifi className="h-4 w-4 mr-1" /> {isOnline ? "Synced" : "Offline"}
          </div>
          <div className="text-sm text-muted-foreground">
            {chain ? chain.name : "No Network"}
          </div>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border bg-background shadow-sm hover:bg-accent"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <WalletConnectButton />
        </div>
      </div>
    </header>
  );
}


