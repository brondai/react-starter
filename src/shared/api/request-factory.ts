import { HTTPError } from "ky";
import type { Options, ResponsePromise } from "ky";
import { ApiError } from "./errors";
import { api } from "@/shared/lib/api";
import {
  RequestBodyType,
  RequestMethod,
  ResponseType,
  type ApiEndpoint,
} from "./types";

type KyMethod = "get" | "post" | "put" | "delete" | "patch" | "head" | "options";

interface RequestOptions {
  body?: Record<string, unknown> | FormData | unknown;
  params?: Record<string, string | number | boolean | undefined>;
  pathParams?: Record<string, string | number>;
  headers?: Record<string, string>;
  signal?: AbortSignal;
}

const PATH_PARAM_PATTERN = /{([^}]+)}/g;
const JSON_CONTENT_TYPE_PATTERN = /[/+]json($|;)/i;

function encodePathParam(value: string | number): string {
  return encodeURIComponent(String(value));
}

function sanitizeUrl(url: string, pathParams?: Record<string, string | number>): string {
  const sanitizedUrl = url.replace(PATH_PARAM_PATTERN, (_match, key: string) => {
    const value = pathParams?.[key];

    if (value === undefined) {
      throw new Error(`Missing path param: ${key}`);
    }

    return encodePathParam(value);
  });

  const unresolvedPathParams = sanitizedUrl.match(PATH_PARAM_PATTERN);
  if (unresolvedPathParams) {
    throw new Error(`Unresolved path params in URL: ${unresolvedPathParams.join(", ")}`);
  }

  return sanitizedUrl;
}

function appendFormDataValue(formData: FormData, key: string, value: unknown) {
  if (value === undefined || value === null) {
    return;
  }

  if (value instanceof Blob) {
    formData.append(key, value);
    return;
  }

  if (value instanceof Date) {
    formData.append(key, value.toISOString());
    return;
  }

  if (Array.isArray(value)) {
    value.forEach((item) => appendFormDataValue(formData, key, item));
    return;
  }

  if (
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
  ) {
    formData.append(key, String(value));
    return;
  }

  formData.append(key, JSON.stringify(value));
}

function createFormData(body: Record<string, unknown>): FormData {
  const formData = new FormData();

  Object.entries(body).forEach(([key, value]) => {
    appendFormDataValue(formData, key, value);
  });

  return formData;
}

async function parseResponse<TResponse>(
  responsePromise: ResponsePromise,
  endpoint: ApiEndpoint,
): Promise<TResponse> {
  const response = await responsePromise;

  if (
    endpoint.responseType === ResponseType.EMPTY ||
    response.status === 204 ||
    response.status === 205
  ) {
    return undefined as TResponse;
  }

  if (endpoint.responseType === ResponseType.TEXT) {
    return (await response.text()) as TResponse;
  }

  const contentType = response.headers.get("content-type");
  const contentLength = response.headers.get("content-length");

  if (contentLength === "0") {
    return undefined as TResponse;
  }

  if (contentType && JSON_CONTENT_TYPE_PATTERN.test(contentType)) {
    return response.json<TResponse>();
  }

  const text = await response.text();
  if (!text) {
    return undefined as TResponse;
  }

  return text as TResponse;
}

export async function request<TResponse>(
  endpoint: ApiEndpoint,
  options: RequestOptions = {}
): Promise<TResponse> {
  const { body, params, pathParams, headers, signal } = options;
  const url = sanitizeUrl(endpoint.url, pathParams);

  const kyOptions: Options = {
    method: endpoint.method as KyMethod,
    headers,
    signal,
  };

  if (body !== undefined) {
    if (endpoint.bodyType === RequestBodyType.FORM_DATA || body instanceof FormData) {
      kyOptions.body =
        body instanceof FormData
          ? body
          : createFormData(body as Record<string, unknown>);
    } else if (endpoint.bodyType === RequestBodyType.QUERY_STRING) {
      const queryParams = new URLSearchParams();
      Object.entries(params ?? {}).forEach(([k, v]) => {
        if (v !== undefined) queryParams.append(k, String(v));
      });
      Object.entries(body as Record<string, unknown>).forEach(([k, v]) => {
        if (v !== undefined) queryParams.append(k, String(v));
      });
      kyOptions.searchParams = queryParams;
    } else if (endpoint.method !== RequestMethod.GET && endpoint.method !== RequestMethod.DELETE) {
      kyOptions.json = body;
    }
  } else if (params) {
    kyOptions.searchParams = params;
  }

  try {
    return await parseResponse<TResponse>(api(url, kyOptions), endpoint);
  } catch (error) {
    if (error instanceof HTTPError) {
      let errorPayload: Record<string, unknown> | undefined;
      let message = error.message;

      try {
        errorPayload = await error.response.json() as Record<string, unknown>;
        message = (errorPayload.message as string) || (errorPayload.error as string) || message;
      } catch {
        // Failed to parse JSON, fallback to standard HTTPError message
      }

      throw new ApiError(message, error.response.status, errorPayload);
    }
    throw error;
  }
}
