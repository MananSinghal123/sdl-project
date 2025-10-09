import { getContract } from "@/lib/ethers";
import { PROJECT_REGISTRY_ADDRESS } from "@/contracts/addresses";
import CarbonProjectRegistry from "@/contracts/abi/CarbonProjectRegistry.json";

export default function useProjectRegistry() {
  const contract = getContract(PROJECT_REGISTRY_ADDRESS, CarbonProjectRegistry.abi);

  const registerProject = async (name: string, metadataURI: string) => {
    return contract.write.registerProject?.([name, metadataURI]);
  };

  return { contract, registerProject };
}


