// services/hooks/mutations/users.mutations.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  updateProfile,
  deleteUser,
  uploadAvatar,
} from "@/services/api/users.api";
import type { UpdateUserDto, User } from "@/types/users.types";

// Update user profile mutation
export function useUpdateProfile() {
  const queryClient = useQueryClient();
  return useMutation<User, Error, UpdateUserDto>({
    mutationFn: updateProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["userProfile"] }); // refresh cache
    },
  });
}

// Delete user mutation
export function useDeleteUser() {
  const queryClient = useQueryClient();
  return useMutation<void, Error>({
    mutationFn: deleteUser,
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: ["userProfile"] }); // clear cache
    },
  });
}

// Upload avatar mutation
export function useUploadAvatar() {
  const queryClient = useQueryClient();
  return useMutation<User, Error, File>({
    mutationFn: uploadAvatar,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["userProfile"] }); // refresh profile
    },
  });
}
