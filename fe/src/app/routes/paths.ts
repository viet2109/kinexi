export const RouteKey = {
  HOME: "HOME",
  LOGIN: "LOGIN",
  REGISTER: "REGISTER",
  NOT_FOUND: "NOT_FOUND",
} as const;

export type RouteKey = keyof typeof RouteKey;

export const ROUTE_PATHS: Record<RouteKey, string> = {
  [RouteKey.HOME]: "/",
  [RouteKey.LOGIN]: "/auth/login",
  [RouteKey.REGISTER]: "/auth/register",
  [RouteKey.NOT_FOUND]: "*",
};
