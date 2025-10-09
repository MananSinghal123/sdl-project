import { getContract } from "@/lib/ethers";
import { DATA_STORE_ADDRESS } from "@/contracts/addresses";
import SensorDataStore from "@/contracts/abi/SensorDataStore.json";

export default function useDataStore() {
  const contract = getContract(DATA_STORE_ADDRESS, SensorDataStore.abi);

  const submitReading = async (sensorId: string, value: number, timestamp: number, nonce: string, signature: string) => {
    // Placeholder signature; adjust to contract
    return contract.write.submitReading?.([sensorId, BigInt(value), BigInt(timestamp), nonce, signature]);
  };

  const getVerifiedReadings = async (): Promise<{
    sensorId: string;
    value: number;
    timestamp: number;
    verifiedBy: string;
    readingHash: string;
    txHash: string;
  }[]> => {
    // Placeholder/mock
    return [
      { sensorId: "A12", value: 42, timestamp: Math.floor(Date.now() / 1000), verifiedBy: "0xVerifier", readingHash: "0xhash1", txHash: "0xtx1" },
    ];
  };

  return { contract, submitReading, getVerifiedReadings };
}


