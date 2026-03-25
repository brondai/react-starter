import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { request } from "@/shared/api/request-factory";
import { MENUS_ENDPOINTS, menusKeys } from "./endpoints";
import { mockMenus } from "./mock";

const USE_MOCKS = import.meta.env.VITE_USE_MOCKS !== "false";
const MOCK_DELAY_MS = 800;

export interface MenuItem {
  id: string;
  label: string;
  path: string;
  icon?: string;
  parentId?: string;
}

async function delay(ms: number) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

export function useMenus() {
  return useQuery({
    queryKey: menusKeys.list(),
    queryFn: async (): Promise<MenuItem[]> => {
      if (USE_MOCKS) {
        await delay(MOCK_DELAY_MS);
        return mockMenus;
      }

      return request<MenuItem[]>(MENUS_ENDPOINTS.LIST);
    },
  });
}

export function useCreateMenu() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Omit<MenuItem, "id">) => {
      return request(MENUS_ENDPOINTS.CREATE, { body: data });
    },
    meta: {
      enableSuccessToast: true,
      enableFailureToast: true,
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: menusKeys.all });
    },
  });
}

export function useUpdateMenu() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: Partial<Omit<MenuItem, "id">>;
    }) => {
      return request(MENUS_ENDPOINTS.UPDATE, {
        pathParams: { id },
        body: data,
      });
    },
    meta: {
      enableSuccessToast: true,
      enableFailureToast: true,
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: menusKeys.all });
    },
  });
}

export function useDeleteMenu() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => {
      return request(MENUS_ENDPOINTS.DELETE, {
        pathParams: { id },
      });
    },
    meta: {
      enableSuccessToast: true,
      enableFailureToast: true,
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: menusKeys.all });
    },
  });
}
