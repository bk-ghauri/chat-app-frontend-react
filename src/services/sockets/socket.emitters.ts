import { getSocket } from "./socket";
import {
  type SendMessagePayload,
  type TypingPayload,
  type MessageStatusPayload,
  MessageSocketEvents,
} from "./socket.types";

export const joinRoom = (conversationId: string) => {
  getSocket().emit(MessageSocketEvents.JOIN_ROOM, { conversationId });
};

export const leaveRoom = (conversationId: string) => {
  getSocket().emit(MessageSocketEvents.LEAVE_ROOM, { conversationId });
};

export const sendMessage = (payload: SendMessagePayload) => {
  getSocket().emit(MessageSocketEvents.NEW_MESSAGE, payload);
};

export const sendTypingStatus = (payload: TypingPayload) => {
  getSocket().emit(
    payload.isTyping
      ? MessageSocketEvents.USER_TYPING
      : MessageSocketEvents.USER_STOPPED_TYPING,
    payload
  );
};

export const markMessageDelivered = (payload: MessageStatusPayload) => {
  getSocket().emit(MessageSocketEvents.MESSAGE_DELIVERED, payload);
};

export const markMessageRead = (payload: MessageStatusPayload) => {
  getSocket().emit(MessageSocketEvents.MESSAGE_READ, payload);
};

export const removeMessage = (payload: MessageStatusPayload) => {
  getSocket().emit(MessageSocketEvents.REMOVE_MESSAGE, payload);
};
