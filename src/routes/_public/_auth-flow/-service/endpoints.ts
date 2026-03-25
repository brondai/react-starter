import { RequestMethod, RequestBodyType, type ApiEndpoint } from "@/shared/api/types";

/**
 * Auth Endpoints.
 */
export const AUTH_ENDPOINTS = {
  LOGIN: {
    url: "login",
    method: RequestMethod.POST,
    bodyType: RequestBodyType.JSON,
  },
  SIGNUP: {
    url: "signup",
    method: RequestMethod.POST,
    bodyType: RequestBodyType.JSON,
  },
  FORGOT_PASSWORD: {
    url: "forgot-password",
    method: RequestMethod.POST,
    bodyType: RequestBodyType.JSON,
  },
} satisfies Record<string, ApiEndpoint>;
