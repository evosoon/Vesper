import { create } from 'zustand';

export interface AuthUser {
  userId: number;
  username: string;
  role: 'user' | 'mod' | 'admin';
}

interface AuthState {
  token: string | null;
  user: AuthUser | null;
  isAuthenticated: boolean;

  login: (token: string, user: AuthUser) => void;
  logout: () => void;
  hydrate: () => void;
}

const STORAGE_KEY_TOKEN = 'vesper_token';
const STORAGE_KEY_USER = 'vesper_user';

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  isAuthenticated: false,

  login: (token, user) => {
    localStorage.setItem(STORAGE_KEY_TOKEN, token);
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
    set({ token, user, isAuthenticated: true });
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEY_TOKEN);
    localStorage.removeItem(STORAGE_KEY_USER);
    set({ token: null, user: null, isAuthenticated: false });
  },

  hydrate: () => {
    try {
      const token = localStorage.getItem(STORAGE_KEY_TOKEN);
      const raw = localStorage.getItem(STORAGE_KEY_USER);
      if (token && raw) {
        const user = JSON.parse(raw) as AuthUser;
        set({ token, user, isAuthenticated: true });
      }
    } catch {
      // Corrupted data — clear it
      localStorage.removeItem(STORAGE_KEY_TOKEN);
      localStorage.removeItem(STORAGE_KEY_USER);
    }
  },
}));
