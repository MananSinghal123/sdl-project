export async function uploadJsonToIPFS(data: unknown): Promise<string> {
  // Placeholder: integrate Pinata/Web3.Storage later
  const mockCid = "bafybeigdyrmockcid";
  await new Promise((r) => setTimeout(r, 200));
  return `ipfs://${mockCid}`;
}

export function ipfsToHttp(uri: string): string {
  if (!uri) return "";
  if (uri.startsWith("ipfs://")) {
    return uri.replace("ipfs://", "https://ipfs.io/ipfs/");
  }
  return uri;
}

export async function resolveIpfsJson<T = any>(uri: string): Promise<T | null> {
  try {
    const httpUrl = ipfsToHttp(uri);
    const res = await fetch(httpUrl, { cache: "no-store" });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}


