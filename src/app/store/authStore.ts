import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, LoginRequest, SignupRequest } from '../types';
import { authApi } from '../api';

interface AuthState {
  user: User | null;
  token: string | null;
  refresh: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (credentials: LoginRequest) => Promise<void>;
  signup: (data: SignupRequest) => Promise<void>;
  googleLogin: () => Promise<void>;
  quickbooksLogin: () => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      refresh: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (credentials: LoginRequest) => {
        set({ isLoading: true, error: null });
        try {
          const response = await authApi.login(credentials);
          if (typeof window !== 'undefined') {
            localStorage.setItem('token', response.token);
            localStorage.setItem('refresh', response.refresh);
          }
          set({
            user: response.user,
            token: response.token,
            refresh: response.refresh,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error: any) {
          set({
            error: error.message || 'Login failed',
            isLoading: false,
          });
          throw error;
        }
      },

      signup: async (data: SignupRequest) => {
        set({ isLoading: true, error: null });
        try {
          const response = await authApi.signup(data);
          if (typeof window !== 'undefined') {
            localStorage.setItem('token', response.token);
            localStorage.setItem('refresh', response.refresh);
          }
          set({
            user: response.user,
            token: response.token,
            refresh: response.refresh,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error: any) {
          set({
            error: error.message || 'Signup failed',
            isLoading: false,
          });
          throw error;
        }
      },

      googleLogin: async () => {
        set({ isLoading: true, error: null });
        try {
          const response = await authApi.googleLogin('mock-google-token');
          if (typeof window !== 'undefined') {
            localStorage.setItem('token', response.token);
            localStorage.setItem('refresh', response.refresh);
          }
          set({
            user: response.user,
            token: response.token,
            refresh: response.refresh,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error: any) {
          set({
            error: error.message || 'Google login failed',
            isLoading: false,
          });
          throw error;
        }
      },

      quickbooksLogin: async () => {
        set({ isLoading: true, error: null });
        try {
          const response = await authApi.quickbooksLogin('mock-qb-code');
          if (typeof window !== 'undefined') {
            localStorage.setItem('token', response.token);
            localStorage.setItem('refresh', response.refresh);
          }
          set({
            user: response.user,
            token: response.token,
            refresh: response.refresh,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error: any) {
          set({
            error: error.message || 'QuickBooks login failed',
            isLoading: false,
          });
          throw error;
        }
      },

      logout: () => {
        // Clear local storage items that are not handled by the persist middleware
        if (typeof window !== 'undefined') {
          localStorage.removeItem('token');
          localStorage.removeItem('refresh');
        }

        // Reset the state. The persist middleware will automatically clear 'auth-storage'.
        set({
          user: null,
          token: null,
          refresh: null,
          isAuthenticated: false,
          error: null,
        });

        // This would handle server-side session invalidation if a real backend were in use.
        authApi.logout();
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        refresh: state.refresh,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
