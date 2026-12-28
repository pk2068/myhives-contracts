import { z } from "zod";

export const UserRoleSchema = z.enum(["admin", "user", "spectator", "vet"]);

export const AuthUserSchema = z.object({
  id: z.uuid(),
  username: z.string(),
  email: z.email(),
  roles: z.array(UserRoleSchema),
});
