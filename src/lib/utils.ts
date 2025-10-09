import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getEtherscanTxUrl(txHash: string, chainId?: number) {
  const base = chainId === 137 ? "https://polygonscan.com" : "https://etherscan.io";
  return `${base}/tx/${txHash}`;
}
