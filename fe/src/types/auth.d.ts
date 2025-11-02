import type { AuthenticatedUserDto } from "./user";

export interface AuthResponse {
  token: TokenResponse;
  user: AuthenticatedUserDto;
}

export interface TokenResponse {
  accessToken: string;
}
