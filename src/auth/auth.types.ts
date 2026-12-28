import type { z } from "zod";

import type { AuthUserSchema, UserRoleSchema } from "./auth.schemas.js";

export type UserRole = z.infer<typeof UserRoleSchema>;

export type AuthUser = z.infer<typeof AuthUserSchema>;
