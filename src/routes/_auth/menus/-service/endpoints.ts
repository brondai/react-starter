import { RequestMethod, type QueryEndpoint } from "@/shared/api/types";

/**
 * Menus Endpoints.
 */
export const menusKeys = {
  all: ["menus"] as const,
  lists: () => [...menusKeys.all, "list"] as const,
  list: () => [...menusKeys.lists()] as const,
  details: () => [...menusKeys.all, "detail"] as const,
  detail: (id: string) => [...menusKeys.details(), id] as const,
};

export const MENUS_ENDPOINTS = {
  LIST: {
    url: "menus",
    method: RequestMethod.GET,
    queryKey: menusKeys.list(),
  },
  DETAIL: {
    url: "menus/{id}",
    method: RequestMethod.GET,
    queryKey: menusKeys.details(),
  },
  CREATE: {
    url: "menus",
    method: RequestMethod.POST,
    queryKey: menusKeys.all,
  },
  UPDATE: {
    url: "menus/{id}",
    method: RequestMethod.PATCH,
    queryKey: menusKeys.all,
  },
  DELETE: {
    url: "menus/{id}",
    method: RequestMethod.DELETE,
    queryKey: menusKeys.all,
  },
} satisfies Record<string, QueryEndpoint>;
