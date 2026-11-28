export const ADMIN_AUTH_COOKIE = "tqp_admin_auth";

export function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (secret && secret.length >= 32) return secret;
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "SESSION_SECRET must be set to a strong value (>= 32 chars) in production",
    );
  }
  return secret ?? "tqp-dev-only-session-secret";
}