import { useAuthSessionListener } from "@/features/auth/hooks";

export const AuthSessionHandler = () => {
  useAuthSessionListener();
  return null;
};
