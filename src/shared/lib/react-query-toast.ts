import type { Mutation, Query } from "@tanstack/react-query";
import { ApiError } from "@/shared/api/errors";
import { toast } from "@/shared/contexts/toast-context";

export interface ReactQueryToastMeta {
  enableSuccessToast?: boolean;
  enableFailureToast?: boolean;
  successToastTitle?: string;
  failureToastTitle?: string;
  successToastDescription?: string;
  failureToastDescription?: string;
}

function extractMessage(value: unknown): string | undefined {
  if (!value || typeof value !== "object") {
    return undefined;
  }

  const record = value as Record<string, unknown>;

  if (typeof record.message === "string") {
    return record.message;
  }

  if (typeof record.error === "string") {
    return record.error;
  }

  if (typeof record.detail === "string") {
    return record.detail;
  }

  return undefined;
}

function getToastMeta(meta: unknown): ReactQueryToastMeta | undefined {
  if (!meta || typeof meta !== "object") {
    return undefined;
  }

  return meta as ReactQueryToastMeta;
}

function getErrorMessage(
  error: unknown,
  fallbackMessage: string,
): string {
  if (error instanceof ApiError) {
    return extractMessage(error.payload) ?? error.message ?? fallbackMessage;
  }

  return fallbackMessage;
}

export function handleMutationSuccessToast(
  data: unknown,
  mutation: Mutation<unknown, unknown, unknown, unknown>,
) {
  const meta = getToastMeta(mutation.meta);

  if (!meta?.enableSuccessToast) {
    return;
  }

  toast.success(
    meta.successToastTitle ?? "Success",
    extractMessage(data) ??
      meta.successToastDescription ??
      "Operation completed successfully.",
  );
}

export function handleMutationErrorToast(
  error: unknown,
  mutation: Mutation<unknown, unknown, unknown, unknown>,
) {
  const meta = getToastMeta(mutation.meta);

  if (!meta?.enableFailureToast) {
    return;
  }

  toast.error(
    meta.failureToastTitle ?? "Request failed",
    meta.failureToastDescription ??
      getErrorMessage(error, "Something went wrong. Please try again."),
  );
}

export function handleQuerySuccessToast(
  data: unknown,
  query: Query<unknown, unknown, unknown, readonly unknown[]>,
) {
  const meta = getToastMeta(query.meta);

  if (!meta?.enableSuccessToast) {
    return;
  }

  toast.success(
    meta.successToastTitle ?? "Success",
    extractMessage(data) ??
      meta.successToastDescription ??
      "Data loaded successfully.",
  );
}

export function handleQueryErrorToast(
  error: unknown,
  query: Query<unknown, unknown, unknown, readonly unknown[]>,
) {
  const meta = getToastMeta(query.meta);

  if (!meta?.enableFailureToast) {
    return;
  }

  toast.error(
    meta.failureToastTitle ?? "Request failed",
    meta.failureToastDescription ??
      getErrorMessage(error, "Something went wrong. Please try again."),
  );
}
