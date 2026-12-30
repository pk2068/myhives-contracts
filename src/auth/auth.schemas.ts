import { z } from "zod";

export const UserRoleSchema = z.enum(["admin", "user", "spectator", "vet"]);

export const AuthUserSchema = z.strictObject({
  id: z.uuid(),
  username: z.string(),
  email: z.email(),
  roles: z.array(UserRoleSchema),
});

export const RegisterRequestSchema = z.strictObject({
  username: z.string().trim().min(1),
  email: z.email(),
  password: z.string().min(6),
});

export const RegisterResponseSchema = z.strictObject({
  success: z.literal(true),
  message: z.string(),
  user: AuthUserSchema,
});

export const LoginRequestSchema = z.strictObject({
  email: z.email(),
  password: z.string().min(1),
});

export const LoginResponseSchema = z.strictObject({
  success: z.literal(true),
  message: z.string(),
  accessToken: z.string().min(1),
  user: AuthUserSchema,
});

export const RefreshTokenResponseSchema = z.strictObject({
  success: z.literal(true),
  message: z.string(),
  accessToken: z.string().min(1),
  user: AuthUserSchema,
});

// Google OAuth exchange

export const OAuthExchangeResponseSchema = z.strictObject({
  success: z.literal(true),
  message: z.string(),
  accessToken: z.string().min(1),
  user: AuthUserSchema,
});

// Logout

export const LogoutResponseSchema = z.strictObject({
  success: z.literal(true),
  message: z.string(),
});

// Current authenticated user

export const GetMeResponseSchema = z.strictObject({
  success: z.literal(true),
  user: AuthUserSchema,
});

// Update current user

export const UpdateMeRequestSchema = z.strictObject({
  username: z.string().trim().min(1).optional(),
  email: z.email().optional(),
  password: z.string().min(6).optional(),
});

export const UpdateMeResponseSchema = z.strictObject({
  success: z.literal(true),
  message: z.string(),
  user: AuthUserSchema,
});
