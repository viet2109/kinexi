import type { User } from "@/types";
import axiosClient from "../http/axios.config";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload extends LoginPayload {
  fullName?: string;
}

const authService = {
  login: async (payload: LoginPayload) => {
    const response = await axiosClient.post<User>("/auth/login", payload);
    return response.data;
  },

  register: async (payload: RegisterPayload) => {
    const response = await axiosClient.post<User>("/auth/register", payload);
    return response.data;
  },
};

export default authService;
