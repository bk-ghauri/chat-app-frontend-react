import type { CreateSuspendedDto } from "@/types/suspended.types";
import api from "./api";

// Get all users
export async function getAllUsers() {
  const res = await api.get("/admin/users");
  return res.data;
}

// Get all suspended users
export async function getSuspendedUsers() {
  const res = await api.get("/admin/suspended-users");
  return res.data;
}

// Check if a specific user is suspended
export async function checkUserSuspended(userId: string) {
  const res = await api.get(`/admin/users/${userId}/suspended`);
  return res.data;
}

// Suspend a user
export async function suspendUser(userId: string, data: CreateSuspendedDto) {
  const res = await api.post(`/admin/users/${userId}/suspend`, data);
  return res.data;
}

// Unsuspend a user
export async function unsuspendUser(userId: string) {
  const res = await api.post(`/admin/users/${userId}/unsuspend`);
  return res.data;
}

// Delete a message
export async function deleteMessage(messageId: string) {
  const res = await api.delete(`/admin/messages/${messageId}`);
  return res.data;
}
