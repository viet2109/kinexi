import type { AuthenticatedUserDto, AuthResponse } from "@/types";
import axiosClient from "../http/axios.config";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  password: string;
  email: string;
}

export interface ResetPasswordPayload {
  token: string;
  password: string;
}

const authService = {
  login: async (payload: LoginPayload) => {
    const response = await axiosClient.post<AuthResponse>(
      "/auth/login",
      payload
    );
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await axiosClient.get<AuthResponse>("/auth/me");
    return response.data;
  },

  getCurrentUserOAuth2Redirect: async (accessToken: string) => {
    const response = await axiosClient.get<AuthenticatedUserDto>("/auth/me", {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    return response.data;
  },

  register: async (payload: RegisterPayload) => {
    const response = await axiosClient.post<void>("/auth/register", payload);
    return response.data;
  },

  refreshToken: async () => {
    const response = await axiosClient.post<string>("/auth/token/refresh");
    return response.data;
  },

  verifyEmail: async (token: string) => {
    const response = await axiosClient.post<void>("/auth/email/verify", token, {
      headers: { "Content-Type": "text/plain" },
    });
    return response.data;
  },

  forgotPassword: async (email: string) => {
    const response = await axiosClient.post<void>(
      "/auth/password/forgot",
      email,
      {
        headers: { "Content-Type": "text/plain" },
      }
    );
    return response.data;
  },

  resetPassword: async (payload: ResetPasswordPayload) => {
    const response = await axiosClient.patch<void>(
      "/auth/password/reset",
      payload
    );
    return response.data;
  },
};

export default authService;
