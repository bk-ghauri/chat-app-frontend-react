import { login, signOut, signup } from "@/services/api/auth.api";
import type { LoginDto, LoginResponse } from "@/types/auth.types";
import type { CreateUserDto } from "@/types/users.types";
import { useMutation } from "@tanstack/react-query";

// Signup Mutation
export const useSignup = () =>
  useMutation<LoginResponse, Error, CreateUserDto>({
    mutationFn: signup,
  });

// Login Mutation
export const useLogin = () =>
  useMutation<LoginResponse, Error, LoginDto>({
    mutationFn: login,
  });

// Sign Out Mutation
export const useSignOut = () =>
  useMutation<void, Error>({
    mutationFn: signOut,
    onSuccess: () => {
      localStorage.removeItem("access_token");
      window.location.href = "/login"; // redirect to login page
    },
  });
