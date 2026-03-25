import { ApiError } from "@/shared/api/errors";

const MOCK_DELAY_MS = 1000;
const MOCK_EMAIL = "admin@example.com";
const MOCK_PASSWORD = "password";

async function delay(ms: number) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

export async function mockLogin(
  credentials: { email: string; password: string },
) {
  await delay(MOCK_DELAY_MS);

  if (
    credentials.email === MOCK_EMAIL &&
    credentials.password === MOCK_PASSWORD
  ) {
    return {
      token: "fake_token_123",
      user: {
        id: "1",
        name: "Admin User",
        email: credentials.email,
        role: "admin",
      },
    };
  }

  throw new ApiError("Invalid credentials.", 400);
}

export async function mockSignup(_credentials: {
  name: string;
  email: string;
  password: string;
}) {
  await delay(MOCK_DELAY_MS);
  return { success: true };
}

export async function mockForgotPassword(
  _credentials: { email: string },
) {
  await delay(MOCK_DELAY_MS);
  return { success: true };
}
