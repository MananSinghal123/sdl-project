import { getContract } from "@/lib/ethers";
import { DATA_STORE_ADDRESS } from "@/contracts/addresses";
import SensorDataStore from "@/contracts/abi/SensorDataStore.json";

export default function useDataStore() {
  const contract = getContract(DATA_STORE_ADDRESS, SensorDataStore.abi);

  const submitReading = async (sensorId: string, value: number) => {
    return contract.write.submitReading?.([sensorId, BigInt(value)]);
  };

  return { contract, submitReading };
}


