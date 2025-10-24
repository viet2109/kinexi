import { useNetworkStatusListener } from "@/hooks/useNetworkStatusListener";

export const NetworkStatusHandler = () => {
  useNetworkStatusListener();

  return null;
};
