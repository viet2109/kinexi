export type UserRole = "USER" | "SELLER" | "ADMIN";

export type AuthProvider = "LOCAL" | "GOOGLE" | "GITHUB";

export type UserStatus =
  | "PENDING"
  | "ACTIVE"
  | "SUSPENDED"
  | "BANNED"
  | "DEACTIVATED";

export interface PermissionDto {
  id: number;
  name: string;
  description?: string | null;
}

export interface RoleDto {
  id: number;
  name: string;
  description?: string | null;
  permissions?: PermissionDto[];
  createdAt?: string | null;
}

export interface ProfileDto {
  id?: number | null;
  bio?: string | null;
  avatarUrl?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
}

export interface UserPreviewDto {
  id: string;
  fullName: string;
  avatarUrl?: string | null;
  status: UserStatus;
}

export interface UserResponseDto {
  id: string;
  firstName?: string | null;
  lastName?: string | null;
  status: UserStatus;
  profile?: ProfileDto | null;
  createdAt?: string | null;
}

export interface AdminUserDto {
  id: string;
  email: string;
  fullName?: string | null;
  profile?: ProfileDto | null;
  emailVerified: boolean;
  status: UserStatus;
  roles?: RoleDto[];
  authProvider?: AuthProvider | null;
  providerId?: string | null;
  bannedUntil?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
}

export interface AuthenticatedUserDto {
  id: string;
  email: string;
  firstName?: string | null;
  lastName?: string | null;
  profile?: ProfileDto | null;
  emailVerified: boolean;
  status: UserStatus;
  authProvider?: AuthProvider | null;
  roles?: RoleDto[];
  createdAt?: string | null;
  updatedAt?: string | null;
}
