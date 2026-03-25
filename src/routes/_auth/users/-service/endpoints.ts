import { RequestMethod, type QueryEndpoint } from "@/shared/api/types";

/**
 * Users Endpoints.
 */
export const usersKeys = {
  all: ["users"] as const,
  lists: () => [...usersKeys.all, "list"] as const,
  list: () => [...usersKeys.lists()] as const,
  details: () => [...usersKeys.all, "detail"] as const,
  detail: (id: string) => [...usersKeys.details(), id] as const,
};

export const USERS_ENDPOINTS = {
  LIST: {
    url: "users",
    method: RequestMethod.GET,
    queryKey: usersKeys.list(),
  },
  DETAIL: {
    url: "users/{id}",
    method: RequestMethod.GET,
    queryKey: usersKeys.details(),
  },
  CREATE: {
    url: "users",
    method: RequestMethod.POST,
    queryKey: usersKeys.all,
  },
  UPDATE: {
    url: "users/{id}",
    method: RequestMethod.PATCH,
    queryKey: usersKeys.all,
  },
  DELETE: {
    url: "users/{id}",
    method: RequestMethod.DELETE,
    queryKey: usersKeys.all,
  },
} satisfies Record<string, QueryEndpoint>;
