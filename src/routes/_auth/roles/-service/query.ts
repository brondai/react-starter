import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { request } from "@/shared/api/request-factory";
import { ROLES_ENDPOINTS, rolesKeys } from "./endpoints";
import { mockRoles } from "./mock";

const USE_MOCKS = import.meta.env.VITE_USE_MOCKS !== "false";
const MOCK_DELAY_MS = 800;

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
}

async function delay(ms: number) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

export function useRoles() {
  return useQuery({
    queryKey: rolesKeys.list(),
    queryFn: async () => {
      if (USE_MOCKS) {
        await delay(MOCK_DELAY_MS);
        return mockRoles;
      }

      return request<Role[]>(ROLES_ENDPOINTS.LIST);
    },
  });
}

export function useCreateRole() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Omit<Role, "id">) => {
      return request(ROLES_ENDPOINTS.CREATE, { body: data });
    },
    meta: {
      enableSuccessToast: true,
      enableFailureToast: true,
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: rolesKeys.all });
    },
  });
}

export function useUpdateRole() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: Partial<Omit<Role, "id">>;
    }) => {
      return request(ROLES_ENDPOINTS.UPDATE, {
        pathParams: { id },
        body: data,
      });
    },
    meta: {
      enableSuccessToast: true,
      enableFailureToast: true,
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: rolesKeys.all });
    },
  });
}

export function useDeleteRole() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => {
      return request(ROLES_ENDPOINTS.DELETE, {
        pathParams: { id },
      });
    },
    meta: {
      enableSuccessToast: true,
      enableFailureToast: true,
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: rolesKeys.all });
    },
  });
}
