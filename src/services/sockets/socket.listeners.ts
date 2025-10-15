import type { Message } from "@/types/messages.types";
import { getSocket } from "./socket";
import {
  MessageSocketEvents,
  type MessageReadByAllPayload,
  type MessageRemovedPayload,
  type MessageStatusPayload,
  type PresencePayload,
  type TypingPayload,
} from "./socket.types";

export const subscribeToMessages = (cb: (msg: Message) => void) => {
  const socket = getSocket();
  socket.on(MessageSocketEvents.RECEIVE_MESSAGE, cb);
  return () => socket.off(MessageSocketEvents.RECEIVE_MESSAGE, cb);
};

export const subscribeToTyping = (cb: (data: TypingPayload) => void) => {
  const socket = getSocket();
  socket.on(MessageSocketEvents.USER_TYPING, cb);
  socket.on(MessageSocketEvents.USER_STOPPED_TYPING, cb);
  return () => {
    socket.off(MessageSocketEvents.USER_TYPING, cb);
    socket.off(MessageSocketEvents.USER_STOPPED_TYPING, cb);
  };
};

export const subscribeToMessageStatus = (
  cb: (data: MessageStatusPayload) => void
) => {
  const socket = getSocket();
  socket.on(MessageSocketEvents.MESSAGE_STATUS_UPDATE, cb);

  return () => {
    socket.off(MessageSocketEvents.MESSAGE_STATUS_UPDATE, cb);
  };
};

export const subscribeToReadByAll = (
  cb: (data: MessageReadByAllPayload) => void
) => {
  const socket = getSocket();
  socket.on(MessageSocketEvents.MESSAGE_READ_BY_ALL, cb);
  return () => socket.off(MessageSocketEvents.MESSAGE_READ_BY_ALL, cb);
};

export const subscribeToRemovedMessages = (
  cb: (data: MessageRemovedPayload) => void
) => {
  const socket = getSocket();
  socket.on(MessageSocketEvents.MESSAGE_REMOVED, cb);
  return () => socket.off(MessageSocketEvents.MESSAGE_REMOVED, cb);
};

export const subscribeToPresence = (handlers: {
  onUserOnline: (data: PresencePayload) => void;
  onUserOffline: (data: PresencePayload) => void;
}) => {
  const socket = getSocket();
  socket.on(MessageSocketEvents.USER_ONLINE, handlers.onUserOnline);
  socket.on(MessageSocketEvents.USER_OFFLINE, handlers.onUserOffline);
  return () => {
    socket.off(MessageSocketEvents.USER_ONLINE, handlers.onUserOnline);
    socket.off(MessageSocketEvents.USER_OFFLINE, handlers.onUserOffline);
  };
};
