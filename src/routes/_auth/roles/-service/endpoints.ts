import { RequestMethod, type QueryEndpoint } from "@/shared/api/types";

/**
 * Roles Endpoints.
 */
export const rolesKeys = {
  all: ["roles"] as const,
  lists: () => [...rolesKeys.all, "list"] as const,
  list: () => [...rolesKeys.lists()] as const,
  details: () => [...rolesKeys.all, "detail"] as const,
  detail: (id: string) => [...rolesKeys.details(), id] as const,
};

export const ROLES_ENDPOINTS = {
  LIST: {
    url: "roles",
    method: RequestMethod.GET,
    queryKey: rolesKeys.list(),
  },
  DETAIL: {
    url: "roles/{id}",
    method: RequestMethod.GET,
    queryKey: rolesKeys.details(),
  },
  CREATE: {
    url: "roles",
    method: RequestMethod.POST,
    queryKey: rolesKeys.all,
  },
  UPDATE: {
    url: "roles/{id}",
    method: RequestMethod.PATCH,
    queryKey: rolesKeys.all,
  },
  DELETE: {
    url: "roles/{id}",
    method: RequestMethod.DELETE,
    queryKey: rolesKeys.all,
  },
} satisfies Record<string, QueryEndpoint>;
