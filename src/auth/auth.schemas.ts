import { z } from "zod";

export const UserRoleSchema = z.enum(["admin", "user", "spectator", "vet"]);

export const AuthUserSchema = z.object({
  id: z.uuid(),
  username: z.string(),
  email: z.email(),
  roles: z.array(UserRoleSchema),
});

export const RegisterRequestSchema = z.object({
  username: z.string().trim().min(1),
  email: z.email(),
  password: z.string().min(6),
});

export const RegisterResponseSchema = z.object({
  success: z.literal(true),
  message: z.string(),
  user: AuthUserSchema,
});
