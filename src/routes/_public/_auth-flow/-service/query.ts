import { useMutation } from "@tanstack/react-query";
import { useAuth } from "@/shared/contexts/auth-context";
import { request } from "@/shared/api/request-factory";
import type { AuthUser } from "@/shared/lib/auth";
import { AUTH_ENDPOINTS } from "./endpoints";
import {
  mockForgotPassword,
  mockLogin,
  mockSignup,
} from "./mock";

const USE_MOCKS = import.meta.env.VITE_USE_MOCKS !== "false";

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
}

export interface SignupCredentials {
  name: string;
  email: string;
  password: string;
}

export interface ForgotPasswordCredentials {
  email: string;
}

async function login(credentials: LoginCredentials): Promise<LoginResponse> {
  if (USE_MOCKS) {
    return mockLogin(credentials);
  }

  return request<LoginResponse>(AUTH_ENDPOINTS.LOGIN, {
    body: credentials,
  });
}

async function signup(credentials: SignupCredentials) {
  if (USE_MOCKS) {
    return mockSignup(credentials);
  }

  return request(AUTH_ENDPOINTS.SIGNUP, {
    body: credentials,
  });
}

async function forgotPassword(credentials: ForgotPasswordCredentials) {
  if (USE_MOCKS) {
    return mockForgotPassword(credentials);
  }

  return request(AUTH_ENDPOINTS.FORGOT_PASSWORD, {
    body: credentials,
  });
}

export function useLogin() {
  const { login: finishLogin } = useAuth();
  
  return useMutation({
    mutationFn: (credentials: LoginCredentials): Promise<LoginResponse> =>
      login(credentials),
    meta: {
      enableSuccessToast: true,
      enableFailureToast: true,
      successToastTitle: "Welcome back!",
      successToastDescription: "You have successfully signed in.",
      failureToastTitle: "Login failed",
      failureToastDescription: "Invalid credentials. Please try again.",
    },
    onSuccess: (data) => {
      finishLogin(data.token, data.user);
    },
  });
}

export function useSignup() {
  return useMutation({
    mutationFn: signup,
    meta: {
      enableSuccessToast: true,
      enableFailureToast: true,
      successToastTitle: "Account created!",
      successToastDescription: "Please sign in with your credentials.",
      failureToastTitle: "Signup failed",
      failureToastDescription: "Please try again later.",
    },
  });
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: (credentials: ForgotPasswordCredentials) =>
      forgotPassword(credentials),
    meta: {
      enableSuccessToast: true,
      enableFailureToast: true,
      successToastTitle: "Check your email",
      successToastDescription: "We've sent a password reset link.",
      failureToastTitle: "Request failed",
      failureToastDescription: "Please try again later.",
    },
  });
}
