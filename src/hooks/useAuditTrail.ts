import { getContract } from "@/lib/ethers";
import { AUDIT_TRAIL_ADDRESS } from "@/contracts/addresses";
import AuditTrail from "@/contracts/abi/AuditTrail.json";

export default function useAuditTrail() {
  const contract = getContract(AUDIT_TRAIL_ADDRESS, AuditTrail.abi);

  const getLogsByProject = async (projectId: number) => {
    return contract.read.getLogsByProject?.([projectId]);
  };

  const getAuditTrail = async (tokenId: number): Promise<{ type: string; at: number; actor: string; data?: string }[]> => {
    // Placeholder/mock lifecycle
    return [
      { type: "ProjectRegistered", at: Math.floor(Date.now() / 1000) - 86400 * 5, actor: "0xCreator" },
      { type: "ReadingVerified", at: Math.floor(Date.now() / 1000) - 86400 * 3, actor: "0xVerifier", data: "42" },
      { type: "CreditMinted", at: Math.floor(Date.now() / 1000) - 86400 * 2, actor: "0xMinter", data: `Token #${tokenId}` },
      { type: "Transfer", at: Math.floor(Date.now() / 1000) - 86400 * 1, actor: "0xUserA → 0xUserB" },
      { type: "Retirement", at: Math.floor(Date.now() / 1000) - 3600 * 6, actor: "0xUserB", data: "Offset conference emissions" },
    ];
  };

  return { contract, getLogsByProject, getAuditTrail };
}


