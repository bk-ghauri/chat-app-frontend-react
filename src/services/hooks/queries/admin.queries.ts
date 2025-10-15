import { useQuery } from "@tanstack/react-query";
import {
  getAllUsers,
  getSuspendedUsers,
  checkUserSuspended,
} from "@/services/api/admin.api";

// Fetch all users
export function useGetAllUsers() {
  return useQuery({
    queryKey: ["admin", "users"],
    queryFn: getAllUsers,
  });
}

// Fetch all suspended users
export function useGetSuspendedUsers() {
  return useQuery({
    queryKey: ["admin", "suspended-users"],
    queryFn: getSuspendedUsers,
  });
}

// Check if a specific user is suspended
export function useCheckUserSuspended(userId: string) {
  return useQuery({
    queryKey: ["admin", "user-suspended", userId],
    queryFn: () => checkUserSuspended(userId),
    enabled: !!userId, // only runs when id exists
  });
}
