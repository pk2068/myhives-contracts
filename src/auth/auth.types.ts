import type { z } from "zod";

import type {
  AuthUserSchema,
  GetMeResponseSchema,
  LoginRequestSchema,
  LoginResponseSchema,
  LogoutResponseSchema,
  OAuthExchangeResponseSchema,
  RefreshTokenResponseSchema,
  RegisterRequestSchema,
  RegisterResponseSchema,
  UpdateMeRequestSchema,
  UpdateMeResponseSchema,
  UserRoleSchema,
} from "./auth.schemas.js";

export type UserRole = z.infer<typeof UserRoleSchema>;
export type AuthUser = z.infer<typeof AuthUserSchema>;

export type RegisterRequest = z.infer<typeof RegisterRequestSchema>;
export type RegisterResponse = z.infer<typeof RegisterResponseSchema>;

export type LoginRequest = z.infer<typeof LoginRequestSchema>;
export type LoginResponse = z.infer<typeof LoginResponseSchema>;

export type RefreshTokenResponse = z.infer<typeof RefreshTokenResponseSchema>;
export type OAuthExchangeResponse = z.infer<typeof OAuthExchangeResponseSchema>;

export type LogoutResponse = z.infer<typeof LogoutResponseSchema>;
export type GetMeResponse = z.infer<typeof GetMeResponseSchema>;

export type UpdateMeRequest = z.infer<typeof UpdateMeRequestSchema>;
export type UpdateMeResponse = z.infer<typeof UpdateMeResponseSchema>;
