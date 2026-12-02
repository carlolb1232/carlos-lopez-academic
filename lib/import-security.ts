import { randomBytes } from "node:crypto";

export type ImportedUser = {
  firstName: string;
  lastName: string;
  email: string;
};
export const MAX_IMPORT_USERS = 100;
export function normalizeImportedUser(value: unknown): ImportedUser | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const row = value as Record<string, unknown>;
  const clean = (v: unknown) =>
    typeof v === "string" ? v.trim().replace(/\s+/g, " ") : "";
  const user = {
    firstName: clean(row.firstName),
    lastName: clean(row.lastName),
    email: clean(row.email).toLowerCase(),
  };
  if (
    [user.firstName, user.lastName].some(
      (name) => name.length < 2 || name.length > 100,
    )
  )
    return null;
  if (user.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email))
    return null;
  return user;
}
export function createTemporaryPassword() {
  return randomBytes(18).toString("base64url") + "!a9";
}
