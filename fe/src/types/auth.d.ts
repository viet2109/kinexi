import type { AuthenticatedUserDto } from "./user";

export interface AuthResponse {
  token: string;
  user: AuthenticatedUserDto;
}

