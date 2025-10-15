export const MessageSocketEvents = {
  JOIN_ROOM: "joinRoom",
  LEAVE_ROOM: "leaveRoom",
  NEW_MESSAGE: "newMessage",
  MESSAGE_DELIVERED: "messageDelivered",
  MESSAGE_READ: "messageRead",
  REMOVE_MESSAGE: "removeMessage",
  USER_TYPING: "userTyping",
  USER_STOPPED_TYPING: "userStoppedTyping",
  USER_ONLINE: "userOnline",
  USER_OFFLINE: "userOffline",
  RECEIVE_MESSAGE: "receiveMessage",
  MESSAGE_STATUS_UPDATE: "messageStatusUpdate",
  MESSAGE_REMOVED: "messageRemoved",
  MESSAGE_READ_BY_ALL: "messageReadByAll",
} as const;
export type MessageSocketEvent =
  (typeof MessageSocketEvents)[keyof typeof MessageSocketEvents];

export interface SendMessagePayload {
  body: string;
  senderId: string;
  conversationId: string;
  attachments?: string[];
  tempId?: string; // optional for optimistic updates
}

export interface MessageStatusPayload {
  conversationId: string;
  messageId: string;
  userId?: string;
}

export interface TypingPayload {
  conversationId: string;
  userId: string;
  isTyping: boolean;
}

export interface RemoveMessagePayload {
  messageId: string;
  conversationId: string;
}

export type MessageReadPayload = RemoveMessagePayload;
export type MessageDeliveredPayload = RemoveMessagePayload;

export interface PresencePayload {
  userId: string;
  conversationId?: string; // optional if global presence
  isOnline: boolean;
}

export interface MessageRemovedPayload {
  messageId: string;
}

export type MessageReadByAllPayload = MessageRemovedPayload;

export interface JoinRoomPayload {
  conversationId: string;
}
