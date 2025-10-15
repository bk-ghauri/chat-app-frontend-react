import { useQuery } from "@tanstack/react-query";
import { fetchMessages } from "@/services/api/messages.api";
import type { Message } from "@/types/messages.types";

/**
 * React Query hook to fetch messages for a conversation.
 * Handles pagination and caching per conversation ID.
 */
export const useMessagesQuery = (
  conversationId: string,
  page = 1,
  limit = 20
) => {
  return useQuery<Message[], Error>({
    queryKey: ["messages", conversationId, page],
    queryFn: () => fetchMessages(conversationId, page, limit),
    enabled: Boolean(conversationId), // only run when conversationId is available
    staleTime: 30_000, // 30 seconds cache
    placeholderData: (prev) => prev, // smooth pagination: keeps previous page’s data while loading new data
  });
};
