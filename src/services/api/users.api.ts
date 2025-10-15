// services/api/users.api.ts
import api from "./api";
import type { User, UpdateUserDto } from "@/types/users.types";

// Get current user profile
export async function getProfile(): Promise<User> {
  const res = await api.get<User>("/users/profile");
  return res.data;
}

// Update user profile
export async function updateProfile(data: UpdateUserDto): Promise<User> {
  const res = await api.patch<User>("/users", data);
  return res.data;
}

// Delete user account
export async function deleteUser(): Promise<void> {
  await api.delete("/users");
}

// Upload avatar
export async function uploadAvatar(file: File): Promise<User> {
  const formData = new FormData();
  formData.append("file", file);

  const res = await api.post<User>("/users/avatar", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}
