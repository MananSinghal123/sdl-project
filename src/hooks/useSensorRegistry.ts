import { getContract } from "@/lib/ethers";
import { SENSOR_REGISTRY_ADDRESS } from "@/contracts/addresses";
import SensorRegistry from "@/contracts/abi/SensorRegistry.json";

export default function useSensorRegistry() {
  const contract = getContract(SENSOR_REGISTRY_ADDRESS, SensorRegistry.abi);

  const registerSensor = async (sensorId: string, publicKey: string) => {
    // Placeholder signature for registration
    return contract.write.registerSensor?.([sensorId, publicKey]);
  };

  const getSensors = async (): Promise<{ sensorId: string; publicKey: string; registered: boolean }[]> => {
    // Placeholder/mock
    return [
      { sensorId: "A12", publicKey: "0xpubkeyA12", registered: true },
      { sensorId: "B07", publicKey: "0xpubkeyB07", registered: false },
    ];
  };

  return { contract, registerSensor, getSensors };
}


