import { AuthResponse, LoginRequest, SignupRequest, User } from '../types';

// Mock user database
const mockUsers: User[] = [];

// Mock authentication functions
export const mockLogin = async (credentials: LoginRequest): Promise<AuthResponse> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Mock authentication logic
  const user = mockUsers.find((u) => u.email === credentials.email);

  if (user) {
    return {
      token: 'mock-jwt-token-' + Date.now(),
      refresh: 'mock-refresh-token-' + Date.now(),
      user,
    };
  }

  // Default demo user
  const demoUser: User = {
    id: '1',
    email: credentials.email,
    firstName: 'Demo',
    lastName: 'User',
  };

  return {
    token: 'mock-jwt-token-' + Date.now(),
    refresh: 'mock-refresh-token-' + Date.now(),
    user: demoUser,
  };
};

export const mockSignup = async (data: SignupRequest): Promise<AuthResponse> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Check if user already exists
  const existingUser = mockUsers.find((u) => u.email === data.email);
  if (existingUser) {
    throw new Error('User already exists');
  }

  const newUser: User = {
    id: (mockUsers.length + 1).toString(),
    email: data.email,
    firstName: data.firstName,
    lastName: data.lastName,
  };

  mockUsers.push(newUser);

  return {
    token: 'mock-jwt-token-' + Date.now(),
    refresh: 'mock-refresh-token-' + Date.now(),
    user: newUser,
  };
};

export const mockGoogleLogin = async (): Promise<AuthResponse> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const user: User = {
    id: '2',
    email: 'user@gmail.com',
    firstName: 'Google',
    lastName: 'User',
  };

  return {
    token: 'mock-jwt-token-google-' + Date.now(),
    refresh: 'mock-refresh-token-google-' + Date.now(),
    user,
  };
};

export const mockQuickBooksLogin = async (): Promise<AuthResponse> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const user: User = {
    id: '3',
    email: 'user@quickbooks.com',
    firstName: 'QuickBooks',
    lastName: 'User',
  };

  return {
    token: 'mock-jwt-token-qb-' + Date.now(),
    refresh: 'mock-refresh-token-qb-' + Date.now(),
    user,
  };
};
