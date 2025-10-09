import { getContract } from "@/lib/ethers";
import { AUDIT_TRAIL_ADDRESS } from "@/contracts/addresses";
import AuditTrail from "@/contracts/abi/AuditTrail.json";

export default function useAuditTrail() {
  const contract = getContract(AUDIT_TRAIL_ADDRESS, AuditTrail.abi);

  const getLogsByProject = async (projectId: number) => {
    return contract.read.getLogsByProject?.([projectId]);
  };

  return { contract, getLogsByProject };
}


