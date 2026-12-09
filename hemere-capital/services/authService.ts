import { apiClient } from "@/lib/api-client";
import { 
  LoginResponse, 
  MeResponse, 
  RefreshResponse, 
  MessageResponse,
  User 
} from "@/types/auth";

export const authService = {
  // POST /api/auth/login
  async login(credentials: Record<string, string>): Promise<LoginResponse> {
    const data = await apiClient.post<LoginResponse>("/auth/login", credentials);
    if (data.token) {
      localStorage.setItem("admin_token", data.token);
    }
    return data;
  },

  // POST /api/auth/logout
  async logout(): Promise<MessageResponse> {
    try {
      return await apiClient.post<MessageResponse>("/auth/logout");
    } finally {
      localStorage.removeItem("admin_token");
    }
  },

  // GET /api/auth/me
  async getMe(): Promise<MeResponse> {
    return apiClient.get<MeResponse>("/auth/me");
  },

  // POST /api/auth/refresh
  async refreshToken(): Promise<RefreshResponse> {
    const data = await apiClient.post<RefreshResponse>("/auth/refresh");
    if (data.token) {
      localStorage.setItem("admin_token", data.token);
    }
    return data;
  },

  // POST /api/auth/forgot-password
  async forgotPassword(email: string): Promise<MessageResponse> {
    return apiClient.post<MessageResponse>("/auth/forgot-password", { email });
  },

  // POST /api/auth/reset-password
  async resetPassword(body: Record<string, string>): Promise<MessageResponse> {
    return apiClient.post<MessageResponse>("/auth/reset-password", body);
  }
};