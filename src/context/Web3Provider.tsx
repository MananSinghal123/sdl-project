"use client";

import { ReactNode } from "react";
import { WagmiProvider, createConfig, http } from "wagmi";
import { mainnet, polygon } from "wagmi/chains";
import { RainbowKitProvider, getDefaultConfig, darkTheme, lightTheme } from "@rainbow-me/rainbowkit";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "demo";
const rpcUrl = process.env.NEXT_PUBLIC_RPC_URL || "https://polygon-rpc.com";

const wagmiConfig = createConfig(
  getDefaultConfig({
    appName: "Carbon Credits DApp",
    projectId,
    chains: [polygon, mainnet],
    transports: {
      [polygon.id]: http(rpcUrl),
      [mainnet.id]: http(),
    },
    ssr: true,
  })
);

const queryClient = new QueryClient();

export default function Web3Provider({ children }: { children: ReactNode }) {
  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider
          modalSize="compact"
          theme={{
            lightMode: lightTheme({ accentColor: "#16a34a" }),
            darkMode: darkTheme({ accentColor: "#22c55e" }),
          }}
        >
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}


