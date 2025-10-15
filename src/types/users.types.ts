export interface CreateUserDto {
  email: string;
  password: string;
  displayName: string;
  avatarUrl?: string;
}

export interface User {
  id: string;
  email: string;
  displayName: string;
  avatarUrl?: string;
  createdAt: string;
  accountType: "PREMIUM" | "FREE" | "ADMIN";
}

export interface UpdateUserDto {
  displayName?: string;
  avatarUrl?: string;
}
