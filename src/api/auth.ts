import { AuthResponse, LoginRequest, SignupRequest } from "@/types";
import { apiClient } from "./client";
import {
    mockGoogleLogin,
    mockLogin,
    mockQuickBooksLogin,
    mockSignup,
} from "./mock";

// Use mock APIs for development
const USE_MOCK = true;

export const authApi = {
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    if (USE_MOCK) {
      return mockLogin(credentials);
    }
    return apiClient.post<AuthResponse>("/auth/login/", credentials);
  },

  signup: async (data: SignupRequest): Promise<AuthResponse> => {
    if (USE_MOCK) {
      return mockSignup(data);
    }
    return apiClient.post<AuthResponse>("/auth/signup/", data);
  },

  googleLogin: async (token: string): Promise<AuthResponse> => {
    if (USE_MOCK) {
      return mockGoogleLogin();
    }
    return apiClient.post<AuthResponse>("/auth/google/", { token });
  },

  quickbooksLogin: async (code: string): Promise<AuthResponse> => {
    if (USE_MOCK) {
      return mockQuickBooksLogin();
    }
    return apiClient.post<AuthResponse>("/auth/quickbooks/", { code });
  },

  logout: async (): Promise<void> => {
    // Client-side state and localStorage are managed by the authStore.
    // This function would handle server-side session invalidation if a real backend were in use.
    return Promise.resolve();
  },

  refreshToken: async (refresh: string): Promise<{ token: string }> => {
    return apiClient.post<{ token: string }>("/auth/refresh/", { refresh });
  },
};
