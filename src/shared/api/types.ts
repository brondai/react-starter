/**
 * Shared API Types.
 */

export const RequestMethod = {
  GET: "GET",
  POST: "POST",
  PUT: "PUT",
  DELETE: "DELETE",
  PATCH: "PATCH",
} as const;

export type RequestMethod = (typeof RequestMethod)[keyof typeof RequestMethod];

export const RequestBodyType = {
  JSON: "JSON",
  FORM_DATA: "FORM_DATA",
  QUERY_STRING: "QUERY_STRING",
} as const;

export type RequestBodyType = (typeof RequestBodyType)[keyof typeof RequestBodyType];

export const ResponseType = {
  JSON: "JSON",
  TEXT: "TEXT",
  EMPTY: "EMPTY",
} as const;

export type ResponseType = (typeof ResponseType)[keyof typeof ResponseType];

export interface ApiEndpoint {
  url: string;
  method: RequestMethod;
  bodyType?: RequestBodyType;
  responseType?: ResponseType;
  queryKey?: readonly unknown[];
}

export interface QueryEndpoint extends ApiEndpoint {
  queryKey: readonly unknown[];
}
