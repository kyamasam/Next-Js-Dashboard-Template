import { apiClient } from './client';
import { AuthResponse, LoginRequest, SignupRequest } from '../types';
import { mockLogin, mockSignup, mockGoogleLogin, mockQuickBooksLogin } from './mock';

// Use mock APIs for development
const USE_MOCK = true;

export const authApi = {
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    if (USE_MOCK) {
      return mockLogin(credentials);
    }
    return apiClient.post<AuthResponse>('/auth/login/', credentials);
  },

  signup: async (data: SignupRequest): Promise<AuthResponse> => {
    if (USE_MOCK) {
      return mockSignup(data);
    }
    return apiClient.post<AuthResponse>('/auth/signup/', data);
  },

  googleLogin: async (token: string): Promise<AuthResponse> => {
    if (USE_MOCK) {
      return mockGoogleLogin();
    }
    return apiClient.post<AuthResponse>('/auth/google/', { token });
  },

  quickbooksLogin: async (code: string): Promise<AuthResponse> => {
    if (USE_MOCK) {
      return mockQuickBooksLogin();
    }
    return apiClient.post<AuthResponse>('/auth/quickbooks/', { code });
  },

  logout: async (): Promise<void> => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('refresh');
    }
  },

  refreshToken: async (refresh: string): Promise<{ token: string }> => {
    return apiClient.post<{ token: string }>('/auth/refresh/', { refresh });
  },
};
