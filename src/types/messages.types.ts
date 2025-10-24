export interface Message {
  id: string;
  sender: MessageSender;
  body?: string | null;
  attachments?: MessageAttachment[];
  createdAt: Date;
  statuses: MessageStatus[];
}
export interface MessageSender {
  id: string;
  name: string;
  avatarUrl?: string;
}

export interface MessageAttachment {
  id: string;
  url: string;
}

export interface MessageStatus {
  receiverId: string;
  status: "SENT" | "DELIVERED" | "READ";
  deliveredAt: Date | null;
  readAt?: Date | null;
}
