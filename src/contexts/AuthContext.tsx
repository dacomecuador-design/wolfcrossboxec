import { createContext, useContext, useCallback, useMemo, type ReactNode } from 'react';
import { trpc } from '@/providers/trpc';

// User from backend (OAuth / tRPC auth.me)
interface BackendUser {
  id: number;
  unionId: string;
  name: string | null;
  email: string | null;
  avatar: string | null;
  role: "user" | "admin" | "superadmin";
  phone: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  lastSignInAt: Date;
}

// Frontend User type (what components expect)
interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string | null;
  status: string;
  lastLogin?: Date;
}

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isSuperAdmin: boolean;
  isLoading: boolean;
  login: (email?: string, password?: string) => Promise<void>;
  adminLogin: (email?: string, password?: string, securityKey?: string) => Promise<void>;
  register: (name: string, email: string, phone: string, password: string) => Promise<void>;
  logout: () => void;
}

function mapBackendUser(backendUser: BackendUser | null): AuthUser | null {
  if (!backendUser) return null;
  return {
    id: String(backendUser.id),
    name: backendUser.name || 'Usuario',
    email: backendUser.email || '',
    role: backendUser.role,
    avatar: backendUser.avatar,
    status: backendUser.isActive ? 'active' : 'inactive',
    lastLogin: backendUser.lastSignInAt,
  };
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function getOAuthUrl() {
  const kimiAuthUrl = import.meta.env.VITE_KIMI_AUTH_URL;
  const appID = import.meta.env.VITE_APP_ID;
  const redirectUri = `${window.location.origin}/api/oauth/callback`;
  const state = btoa(redirectUri);

  const url = new URL(`${kimiAuthUrl}/api/oauth/authorize`);
  url.searchParams.set("client_id", appID);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "profile");
  url.searchParams.set("state", state);

  return url.toString();
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const utils = trpc.useUtils();

  // Get real user from backend
  const {
    data: backendUser,
    isLoading: userLoading,
  } = trpc.auth.me.useQuery(undefined, {
    staleTime: 1000 * 60 * 5,
    retry: false,
  });

  const logoutMutation = trpc.auth.logout.useMutation({
    onSuccess: async () => {
      await utils.invalidate();
      window.location.href = '/';
    },
  });

  const user = mapBackendUser((backendUser as unknown as BackendUser) ?? null);
  const isAuthenticated = !!user;
  const isAdmin = user?.role === 'admin' || user?.role === 'superadmin';
  const isSuperAdmin = user?.role === 'superadmin';

  // All login methods redirect to OAuth (Kimi)
  const login = useCallback(async () => {
    window.location.href = getOAuthUrl();
  }, []);

  const adminLogin = useCallback(async () => {
    window.location.href = getOAuthUrl();
  }, []);

  // Register also goes through OAuth
  const register = useCallback(async () => {
    window.location.href = getOAuthUrl();
  }, []);

  const logout = useCallback(() => {
    logoutMutation.mutate();
  }, [logoutMutation]);

  const value = useMemo(() => ({
    user,
    isAuthenticated,
    isAdmin,
    isSuperAdmin,
    isLoading: userLoading || logoutMutation.isPending,
    login,
    adminLogin,
    register,
    logout,
  }), [user, isAuthenticated, isAdmin, isSuperAdmin, userLoading, logoutMutation.isPending, login, adminLogin, register, logout]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
