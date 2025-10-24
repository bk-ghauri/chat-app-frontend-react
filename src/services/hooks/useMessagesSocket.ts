import { useEffect } from "react";
import { initSocket, getSocket } from "@/services/sockets/socket";
import {
  subscribeToMessages,
  subscribeToTyping,
  subscribeToMessageStatus,
  subscribeToRemovedMessages,
  subscribeToPresence,
} from "@/services/sockets/socket.listeners";
import type { Message } from "@/types/messages.types";
import type {
  MessageRemovedPayload,
  MessageStatusPayload,
  PresencePayload,
  TypingPayload,
} from "../sockets/socket.types";

/**
 * Props for the useMessagesSocket hook
 */
interface UseMessagesSocketProps {
  conversationId: string;
  onMessageReceived?: (message: Message) => void;
  onTyping?: (data: TypingPayload) => void;
  onMessageStatusUpdate?: (data: MessageStatusPayload) => void;
  onMessageRemoved?: (data: MessageRemovedPayload) => void;
  onUserOnline?: (data: PresencePayload) => void;
  onUserOffline?: (data: PresencePayload) => void;
}

/**
 * Sets up all message-related socket listeners and joins the conversation room.
 * Handles automatic cleanup on unmount or conversation switch.
 */

export function useMessagesSocket({
  conversationId,
  onMessageReceived,
  onTyping,
  onMessageStatusUpdate,
  onMessageRemoved,
  onUserOnline,
  onUserOffline,
}: UseMessagesSocketProps) {
  useEffect(() => {
    const socket = initSocket();

    // Join this conversation room
    socket.emit("joinRoom", { conversationId });

    // Subscribe to events
    const unsubMessages = onMessageReceived
      ? subscribeToMessages(onMessageReceived)
      : undefined;

    const unsubTyping = onTyping ? subscribeToTyping(onTyping) : undefined;

    const unsubStatus = onMessageStatusUpdate
      ? subscribeToMessageStatus(onMessageStatusUpdate)
      : undefined;

    const unsubRemoved = onMessageRemoved
      ? subscribeToRemovedMessages(onMessageRemoved)
      : undefined;

    const unsubPresence =
      onUserOnline && onUserOffline
        ? subscribeToPresence({ onUserOnline, onUserOffline })
        : undefined;

    // Cleanup on unmount
    return () => {
      const s = getSocket();
      s.emit("leaveRoom", { conversationId });

      unsubMessages?.();
      unsubTyping?.();
      unsubStatus?.();
      unsubRemoved?.();
      unsubPresence?.();
    };
  }, [
    conversationId,
    onMessageReceived,
    onTyping,
    onMessageStatusUpdate,
    onMessageRemoved,
    onUserOnline,
    onUserOffline,
  ]);
}
