import { getContract } from "@/lib/ethers";
import { SENSOR_REGISTRY_ADDRESS } from "@/contracts/addresses";
import SensorRegistry from "@/contracts/abi/SensorRegistry.json";

export default function useSensorRegistry() {
  const contract = getContract(SENSOR_REGISTRY_ADDRESS, SensorRegistry.abi);

  const registerSensor = async (projectId: number, deviceId: string) => {
    return contract.write.registerSensor?.([projectId, deviceId]);
  };

  return { contract, registerSensor };
}


