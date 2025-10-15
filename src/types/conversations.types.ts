export interface Conversation {
  id: string;
  type: "DM" | "GROUP";
  name?: string; // for groups
  members: ConversationMember[];
  createdBy: ConversationCreator | null;
  createdAt: Date;
}

export interface CreateConversationDto {
  type: "DM" | "GROUP";
  name?: string; // for group creation
  memberIds: string[];
}

export interface AddMembersDto {
  memberIds: string[];
}

export interface ConversationMember {
  id: string;
  displayName: string;
  avatarUrl?: string;
  role: "ADMIN" | "MEMBER";
}

export interface ConversationCreator {
  id: string;
  displayName: string;
  avatarUrl?: string;
}
