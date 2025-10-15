import { useQuery } from "@tanstack/react-query";
import {
  getUserConversations,
  getConversationById,
} from "@/services/api/conversations.api";

export function useUserConversations() {
  return useQuery({
    queryKey: ["conversations"],
    queryFn: getUserConversations,
  });
}

export function useConversation(id: string) {
  return useQuery({
    queryKey: ["conversation", id],
    queryFn: () => getConversationById(id),
    enabled: !!id,
  });
}
