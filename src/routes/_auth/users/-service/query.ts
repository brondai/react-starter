import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { request } from "@/shared/api/request-factory";
import { USERS_ENDPOINTS, usersKeys } from "./endpoints";
import { mockUsers } from "./mock";

const USE_MOCKS = import.meta.env.VITE_USE_MOCKS !== "false";
const MOCK_DELAY_MS = 800;
const USERS_STALE_TIME_MS = 30_000;

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: "active" | "inactive";
}

async function delay(ms: number) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

export const usersQueryOptions = {
  queryKey: usersKeys.list(),
  staleTime: USERS_STALE_TIME_MS,
  queryFn: async () => {
    if (USE_MOCKS) {
      await delay(MOCK_DELAY_MS);
      return mockUsers;
    }

    return request<User[]>(USERS_ENDPOINTS.LIST);
  },
};

export function useUsers() {
  return useQuery(usersQueryOptions);
}

export function useCreateUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Omit<User, "id">) => {
      return request(USERS_ENDPOINTS.CREATE, { body: data });
    },
    meta: {
      enableSuccessToast: true,
      enableFailureToast: true,
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: usersKeys.all });
    },
  });
}

export function useUpdateUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: Partial<Omit<User, "id">>;
    }) => {
      return request(USERS_ENDPOINTS.UPDATE, {
        pathParams: { id },
        body: data,
      });
    },
    meta: {
      enableSuccessToast: true,
      enableFailureToast: true,
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: usersKeys.all });
    },
  });
}

export function useDeleteUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => {
      return request(USERS_ENDPOINTS.DELETE, {
        pathParams: { id },
      });
    },
    meta: {
      enableSuccessToast: true,
      enableFailureToast: true,
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: usersKeys.all });
    },
  });
}
