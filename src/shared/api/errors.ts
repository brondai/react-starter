/**
 * Custom Error class for API failures.
 * 
 * Extracts and strictly types backend error responses (e.g., from a 400 or 500 status code)
 * so that the UI can accurately display backend validation messages.
 */
export class ApiError extends Error {
  public status: number;
  public payload?: Record<string, unknown>;

  constructor(message: string, status: number, payload?: Record<string, unknown>) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.payload = payload;

    Object.setPrototypeOf(this, ApiError.prototype);
  }
}
