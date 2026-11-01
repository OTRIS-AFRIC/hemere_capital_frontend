export interface User {
  id: number;
  name: string;
  email: string;
  is_admin: boolean;
  created_at: string;
  updated_at: string;
}

export interface LoginResponse {
  user: User;
  token: string;
  token_type: string;
}

export interface MeResponse {
  user: User;
}

export interface RefreshResponse {
  token: string;
  token_type: string;
}

export interface MessageResponse {
  message: string;
}