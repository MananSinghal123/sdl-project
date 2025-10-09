import { getPublicClient, getWalletClient } from "wagmi/actions";
import { Address, createPublicClient, http } from "viem";
import { polygon } from "wagmi/chains";

export function getContract(address: string, abi: any) {
  const publicClient = getPublicClient?.() || createPublicClient({ chain: polygon, transport: http() });
  return {
    read: new Proxy({}, {
      get: (_, prop: string) => async (args: any[] = []) => {
        return publicClient.readContract({ address: address as Address, abi, functionName: prop as any, args });
      },
    }),
    write: new Proxy({}, {
      get: (_, prop: string) => async (args: any[] = []) => {
        const walletClient = await getWalletClient?.();
        if (!walletClient) throw new Error("Wallet not connected");
        return walletClient.writeContract({ address: address as Address, abi, functionName: prop as any, args });
      },
    }),
  } as const;
}


