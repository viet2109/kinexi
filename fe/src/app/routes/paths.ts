export const RouteKey = {
  HOME: "HOME",
  OVERVIEW: "OVERVIEW",
  LOGIN: "LOGIN",
  REGISTER: "REGISTER",
  VERIFY_EMAIL: "VERIFY_EMAIL",
  OAUTH2_REDIRECT: "OAUTH2_REDIRECT",
  FORBIDDEN: "FORBIDDEN",
  NOT_FOUND: "NOT_FOUND",
} as const;

export type RouteKey = keyof typeof RouteKey;

export const ROUTE_PATHS: Record<RouteKey, string> = {
  [RouteKey.HOME]: "/",
  [RouteKey.OVERVIEW]: "/overview",
  [RouteKey.LOGIN]: "/auth/login",
  [RouteKey.REGISTER]: "/auth/register",
  [RouteKey.VERIFY_EMAIL]: "/auth/verify-email",
  [RouteKey.OAUTH2_REDIRECT]: "/oauth2/redirect",
  [RouteKey.FORBIDDEN]: "/403",
  [RouteKey.NOT_FOUND]: "*",
};
