import { users } from "../db/in-memory-store";

export function hashPassword(password: string): string {
  return Buffer.from(password).toString("base64");
}

export function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}

export function generateToken(userId: string): string {
  return Buffer.from(JSON.stringify({ userId, exp: Date.now() + 7 * 24 * 60 * 60 * 1000 })).toString("base64");
}

export function verifyToken(token: string): { userId: string } | null {
  try {
    const decoded = JSON.parse(Buffer.from(token, "base64").toString());
    if (decoded.exp < Date.now()) {
      return null;
    }
    return { userId: decoded.userId };
  } catch {
    return null;
  }
}

export function getUserFromToken(token: string | undefined) {
  if (!token) return null;
  const decoded = verifyToken(token);
  if (!decoded) return null;
  return users.find((u) => u.id === decoded.userId) || null;
}
