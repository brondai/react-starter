import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { auth as authLib, type AuthUser } from "@/shared/lib/auth";
import { AUTH_EVENTS } from "@/shared/lib/api";

export interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (token: string, user: AuthUser) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

interface AuthProviderProps {
  children: React.ReactNode;
}

function getAuthSnapshot() {
  const isAuthenticated = authLib.isAuthenticated();

  if (!isAuthenticated) {
    if (authLib.getToken() || authLib.getUser()) {
      authLib.clear();
    }

    return {
      user: null,
      isAuthenticated: false,
    };
  }

  return {
    user: authLib.getUser(),
    isAuthenticated: true,
  };
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [authState, setAuthState] = useState(getAuthSnapshot);

  const logout = useCallback(() => {
    authLib.clear();
  }, []);

  useEffect(() => {
    const handleUnauthorized = () => {
      logout();
      setAuthState(getAuthSnapshot());
    };

    window.addEventListener(AUTH_EVENTS.UNAUTHORIZED, handleUnauthorized);
    return () => window.removeEventListener(AUTH_EVENTS.UNAUTHORIZED, handleUnauthorized);
  }, [logout]);

  useEffect(() => {
    const syncAuthState = () => {
      setAuthState(getAuthSnapshot());
    };

    window.addEventListener("storage", syncAuthState);
    return () => window.removeEventListener("storage", syncAuthState);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: authState.user,
      isAuthenticated: authState.isAuthenticated,
      login: (token, userData) => {
        authLib.setToken(token);
        authLib.setUser(userData);
        setAuthState({
          user: userData,
          isAuthenticated: true,
        });
      },
      logout: () => {
        logout();
        setAuthState({
          user: null,
          isAuthenticated: false,
        });
      },
    }),
    [authState.isAuthenticated, authState.user, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
