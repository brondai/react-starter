import { redirect } from "@tanstack/react-router";

interface BeforeLoadContext {
  location: {
    href: string;
  };
}

const AUTH_TOKEN_KEY = "auth_token";
const AUTH_USER_KEY = "auth_user";
const TOKEN_EXPIRY_KEY = "auth_token_expiry";
const DEFAULT_TOKEN_EXPIRY_MS = 24 * 60 * 60 * 1000;

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role?: string;
}

export const auth = {
  getToken(): string | null {
    return localStorage.getItem(AUTH_TOKEN_KEY);
  },

  setToken(token: string, expiryMs: number = DEFAULT_TOKEN_EXPIRY_MS): void {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
    const expiryTime = Date.now() + expiryMs;
    localStorage.setItem(TOKEN_EXPIRY_KEY, expiryTime.toString());
  },

  getUser(): AuthUser | null {
    const userStr = localStorage.getItem(AUTH_USER_KEY);
    if (!userStr) return null;
    try {
      return JSON.parse(userStr) as AuthUser;
    } catch {
      return null;
    }
  },

  setUser(user: AuthUser): void {
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
  },

  getTokenExpiry(): number | null {
    const expiryStr = localStorage.getItem(TOKEN_EXPIRY_KEY);
    if (!expiryStr) return null;
    return parseInt(expiryStr, 10);
  },

  isTokenExpired(): boolean {
    const expiry = this.getTokenExpiry();
    if (expiry === null) return false;
    return Date.now() > expiry;
  },

  clear(): void {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(AUTH_USER_KEY);
    localStorage.removeItem(TOKEN_EXPIRY_KEY);
  },

  isAuthenticated(): boolean {
    return !!this.getToken() && !this.isTokenExpired();
  },
};

export const requireAuth = (redirectTo = "/login") => {
  return {
    beforeLoad: ({ location }: BeforeLoadContext) => {
      if (!auth.isAuthenticated()) {
        const search: { redirect?: string; expired?: boolean } = { redirect: location.href };
        if (auth.isTokenExpired()) {
          search.expired = true;
        }
        throw redirect({
          to: redirectTo,
          search,
        });
      }
    },
  };
};

export const requireGuest = (redirectTo = "/dashboard") => {
  return {
    beforeLoad: ({ location }: BeforeLoadContext) => {
      if (auth.isAuthenticated()) {
        throw redirect({
          to: redirectTo,
          search: { redirect: location.href },
        });
      }
    },
  };
};
