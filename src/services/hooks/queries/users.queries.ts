import { useQuery } from "@tanstack/react-query";
import { getProfile } from "@/services/api/users.api";
import type { User } from "@/types/users.types";

// Fetch logged-in user profile
export function useUserProfile() {
  return useQuery<User>({
    queryKey: ["userProfile"],
    queryFn: getProfile,
    staleTime: 1000 * 60 * 5, // cache for 5 min
  });
}
