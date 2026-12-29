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
  password: z.string().min(8),
});

export const RegisterResponseSchema = z.object({
  success: z.literal(true),
  message: z.string(),
  user: AuthUserSchema,
});

export const LoginRequestSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
});

export const LoginResponseSchema = z.object({
  success: z.literal(true),
  message: z.string(),
  accessToken: z.string().min(1),
  user: AuthUserSchema,
});

export const RefreshTokenResponseSchema = z.object({
  success: z.literal(true),
  message: z.string(),
  accessToken: z.string().min(1),
  user: AuthUserSchema,
});

// Google OAuth exchange

export const OAuthExchangeResponseSchema = z.object({
  success: z.literal(true),
  message: z.string(),
  accessToken: z.string().min(1),
  user: AuthUserSchema,
});

// Logout

export const LogoutResponseSchema = z.object({
  success: z.literal(true),
  message: z.string(),
});

// Current authenticated user

export const GetMeResponseSchema = z.object({
  success: z.literal(true),
  user: AuthUserSchema,
});

// Update current user

export const UpdateMeRequestSchema = z.object({
  username: z.string().trim().min(1).optional(),
  email: z.email().optional(),
  password: z.string().min(8).optional(),
});

export const UpdateMeResponseSchema = z.object({
  success: z.literal(true),
  message: z.string(),
  user: AuthUserSchema,
});
