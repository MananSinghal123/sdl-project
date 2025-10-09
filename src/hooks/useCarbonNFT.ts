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

  const mintCredit = async (projectId: number, recipient: string, evidenceUris: string[]) => {
    // Placeholder signature
    return contract.write.mintCredit?.([BigInt(projectId), recipient, evidenceUris]);
  };

  const getOwnedCredits = async (owner?: string): Promise<{
    tokenId: number;
    projectId: number;
    amountTons: number;
    metadataURI: string;
    status: "Active" | "Retired";
  }[]> => {
    // Placeholder/mock
    const o = owner || address || "0x";
    return [
      { tokenId: 1, projectId: 101, amountTons: 1, metadataURI: "ipfs://credit1", status: "Active" },
      { tokenId: 2, projectId: 87, amountTons: 1, metadataURI: "ipfs://credit2", status: "Retired" },
    ];
  };

  const transferCredit = async (tokenId: number, to: string) => {
    return contract.write.transferFrom?.([address, to, BigInt(tokenId)]);
  };

  const retireCredit = async (tokenId: number, reason: string) => {
    return contract.write.retireCredit?.([BigInt(tokenId), reason]);
  };

  // Marketplace stubs
  const listCredit = async (tokenId: number, priceWei: bigint) => {
    return contract.write.listCredit?.([BigInt(tokenId), priceWei]);
  };

  const buyCredit = async (tokenId: number) => {
    return contract.write.buyCredit?.([BigInt(tokenId)]);
  };

  const cancelListing = async (tokenId: number) => {
    return contract.write.cancelListing?.([BigInt(tokenId)]);
  };

  const getMarketplaceListings = async (): Promise<{
    tokenId: number;
    projectId: number;
    amountTons: number;
    metadataURI: string;
    seller: string;
    priceWei: bigint;
    status: "Listed" | "Sold" | "Cancelled";
  }[]> => {
    return [
      { tokenId: 10, projectId: 101, amountTons: 1, metadataURI: "ipfs://credit10", seller: "0xSeller", priceWei: 1000000000000000n, status: "Listed" },
    ];
  };

  return { address, contract, mint, mintCredit, getOwnedCredits, transferCredit, retireCredit, listCredit, buyCredit, cancelListing, getMarketplaceListings };
}

export default useCarbonNFT;


