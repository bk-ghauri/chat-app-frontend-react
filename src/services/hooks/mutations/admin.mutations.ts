import { useMutation } from "@tanstack/react-query";
import {
  suspendUser,
  unsuspendUser,
  deleteMessage,
} from "@/services/api/admin.api";
import type { CreateSuspendedDto } from "@/types/suspended.types";

// Suspend a user
export function useSuspendUser() {
  return useMutation({
    mutationFn: ({
      userId,
      data,
    }: {
      userId: string;
      data: CreateSuspendedDto;
    }) => suspendUser(userId, data),
  });
}

// Unsuspend a user
export function useUnsuspendUser() {
  return useMutation({
    mutationFn: (userId: string) => unsuspendUser(userId),
  });
}

// Delete a message
export function useDeleteMessage() {
  return useMutation({
    mutationFn: (messageId: string) => deleteMessage(messageId),
  });
}
