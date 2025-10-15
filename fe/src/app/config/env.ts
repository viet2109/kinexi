const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8080/api";
const WS_URL = import.meta.env.VITE_WS_URL ?? "ws://localhost:8080/ws";
const APP_NAME = import.meta.env.VITE_APP_NAME ?? "MyApp";

export const env = {
  apiUrl: API_URL,
  wsUrl: WS_URL,
  appName: APP_NAME,
} as const;
