export type UserRole = 'USER' | 'SELLER' | 'ADMIN';

export type UserStatus = 'ACTIVE' | 'INACTIVE' | 'BANNED';

export interface User {
  id: string;
  username: string;
  email: string;
  avatarUrl?: string;
  bio?: string;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
  updatedAt: string;
}
