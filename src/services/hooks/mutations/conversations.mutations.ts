import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createDm,
  createGroup,
  addGroupMembers,
  removeGroupMember,
} from "@/services/api/conversations.api";
import type {
  CreateConversationDto,
  AddMembersDto,
} from "@/types/conversations.types";

export function useCreateDm() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dto: CreateConversationDto) => createDm(dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
    },
  });
}

export function useCreateGroup() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dto: CreateConversationDto) => createGroup(dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
    },
  });
}

export function useAddGroupMembers(conversationId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dto: AddMembersDto) => addGroupMembers(conversationId, dto),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["conversation", conversationId],
      });
    },
  });
}

export function useRemoveGroupMember(conversationId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (removedUserId: string) =>
      removeGroupMember(conversationId, removedUserId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["conversation", conversationId],
      });
    },
  });
}
