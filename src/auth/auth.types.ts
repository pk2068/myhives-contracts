import type { z } from "zod";

import type {
  AuthUserSchema,
  RegisterRequestSchema,
  RegisterResponseSchema,
  UserRoleSchema,
} from "./auth.schemas.js";

export type UserRole = z.infer<typeof UserRoleSchema>;

export type AuthUser = z.infer<typeof AuthUserSchema>;

export type RegisterRequest = z.infer<typeof RegisterRequestSchema>;

export type RegisterResponse = z.infer<typeof RegisterResponseSchema>;
