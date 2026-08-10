export interface Env {
  DB: D1Database;
  MEDIA: R2Bucket;
  JWT_SECRET: string;
}

export type Role = "customer" | "admin";
export type KeyStatus = "unused" | "used" | "revoked";

export interface AuthUser {
  id: string;
  role: Role;
}
