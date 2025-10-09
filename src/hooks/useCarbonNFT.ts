import { useCallback } from "react";
import { useAccount } from "wagmi";
import { getContract } from "@/lib/ethers";
import { CARBON_NFT_ADDRESS } from "@/contracts/addresses";
import CarbonCreditNFT from "@/contracts/abi/CarbonCreditNFT.json";

export function useCarbonNFT() {
  const { address } = useAccount();
  const contract = getContract(CARBON_NFT_ADDRESS, CarbonCreditNFT.abi);

  const mint = useCallback(async (to: string, tokenURI: string) => {
    return contract.write.mint?.([to, tokenURI]);
  }, [contract]);

  return { address, contract, mint };
}

export default useCarbonNFT;


