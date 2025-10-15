import { useQuery } from "@tanstack/react-query";
import { refreshToken } from "@/services/api/auth.api";
import type { LoginResponse } from "@/types/auth.types";

// Refresh Token Query (optional, manual trigger)
export const useRefreshToken = () =>
  useQuery<LoginResponse, Error>({
    queryKey: ["auth", "refresh"],
    queryFn: refreshToken,
    enabled: false, // only call manually
  });
