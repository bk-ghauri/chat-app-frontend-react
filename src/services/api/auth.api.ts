import type { CreateUserDto } from "@/types/users.types";
import api from "./api";
import type { LoginDto, LoginResponse } from "@/types/auth.types";

// POST /auth/signup
export const signup = async (data: CreateUserDto): Promise<LoginResponse> => {
  const res = await api.post<LoginResponse>("/auth/signup", data);
  return res.data;
};

// POST /auth/login
export const login = async (data: LoginDto): Promise<LoginResponse> => {
  const res = await api.post<LoginResponse>("/auth/login", data);
  return res.data;
};

// POST /auth/refresh
export const refreshToken = async (): Promise<LoginResponse> => {
  const res = await api.post<LoginResponse>("/auth/refresh");
  return res.data;
};

// POST /auth/signout
export const signOut = async (): Promise<void> => {
  await api.post("/auth/signout");
};
