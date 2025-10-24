import api from "./api";
import type {
  Conversation,
  CreateConversationDto,
  AddMembersDto,
} from "@/types/conversations.types";

// Get all user conversations
export async function getUserConversations(): Promise<Conversation[]> {
  const res = await api.get("/conversations");
  return res.data;
}

// Get a specific conversation with members
export async function getConversationById(id: string): Promise<Conversation> {
  const res = await api.get(`/conversations/${id}`);
  return res.data;
}

// Create a direct message (DM)
export async function createDm(
  dto: CreateConversationDto
): Promise<Conversation> {
  const res = await api.post("/conversations/DMs", dto);
  return res.data;
}

// Create a group conversation (premium users only)
export async function createGroup(
  dto: CreateConversationDto
): Promise<Conversation> {
  const res = await api.post("/conversations/groups", dto);
  return res.data;
}

// Add members to a group
export async function addGroupMembers(
  conversationId: string,
  dto: AddMembersDto
): Promise<Conversation> {
  const res = await api.patch(
    `/conversations/groups/${conversationId}/add-members`,
    dto
  );
  return res.data;
}

// Remove a member from a group or leave group
export async function removeGroupMember(
  conversationId: string,
  removedUserId: string
): Promise<void> {
  await api.delete(
    `/conversations/groups/${conversationId}/remove-members/${removedUserId}`
  );
}
