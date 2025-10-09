import { getContract } from "@/lib/ethers";
import { PROJECT_REGISTRY_ADDRESS } from "@/contracts/addresses";
import CarbonProjectRegistry from "@/contracts/abi/CarbonProjectRegistry.json";
import { Address } from "viem";

export type Project = {
  id: number;
  owner: Address;
  metadataURI: string;
  sensorsLinked: number;
};

export default function useProjectRegistry() {
  const contract = getContract(PROJECT_REGISTRY_ADDRESS, CarbonProjectRegistry.abi);

  const registerProject = async (metadataURI: string, sensorPublicKeys: string[]) => {
    // Placeholder: adjust to actual contract signature
    return contract.write.registerProject?.([metadataURI, sensorPublicKeys]);
  };

  const getProjects = async (): Promise<Project[]> => {
    // Placeholder/mock until integrated with contract
    return [
      { id: 1, owner: "0x0000000000000000000000000000000000000001" as Address, metadataURI: "ipfs://example1", sensorsLinked: 2 },
      { id: 2, owner: "0x0000000000000000000000000000000000000002" as Address, metadataURI: "ipfs://example2", sensorsLinked: 5 },
    ];
  };

  return { contract, registerProject, getProjects };
}


