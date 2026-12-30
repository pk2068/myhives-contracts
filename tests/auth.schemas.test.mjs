
import test from "node:test";
import assert from "node:assert/strict";

import {
  UserRoleSchema,
  AuthUserSchema,
  RegisterRequestSchema,
  RegisterResponseSchema,
  LoginRequestSchema,
  LoginResponseSchema,
  RefreshTokenResponseSchema,
  OAuthExchangeResponseSchema,
  LogoutResponseSchema,
  GetMeResponseSchema,
  UpdateMeRequestSchema,
  UpdateMeResponseSchema,
} from "../dist/auth/auth.schemas.js";

const validUser = {
  id: "550e8400-e29b-41d4-a716-446655440000",
  username: "beekeeper",
  email: "beekeeper@example.com",
  roles: ["user"],
};

test("UserRoleSchema accepts only supported roles", () => {
  for (const role of ["admin", "user", "spectator", "vet"]) {
    assert.equal(UserRoleSchema.safeParse(role).success, true);
  }

  assert.equal(UserRoleSchema.safeParse("unknown").success, false);
});

test("AuthUserSchema validates the public user structure", () => {
  assert.equal(AuthUserSchema.safeParse(validUser).success, true);

  assert.equal(
    AuthUserSchema.safeParse({
      ...validUser,
      roles: ["user", "unknown"],
    }).success,
    false,
  );

  assert.equal(
  AuthUserSchema.safeParse({
    ...validUser,
    password_hash: "must-not-leak",
  }).success,
  false,
);
});

test("RegisterRequestSchema validates registration input", () => {
  const result = RegisterRequestSchema.safeParse({
    username: " beekeeper ",
    email: "beekeeper@example.com",
    password: "secret123",
  });

  assert.equal(result.success, true);

  if (result.success) {
    assert.equal(result.data.username, "beekeeper");
  }

  assert.equal(
    RegisterRequestSchema.safeParse({
      username: " ",
      email: "beekeeper@example.com",
      password: "secret123",
    }).success,
    false,
  );

  assert.equal(
    RegisterRequestSchema.safeParse({
      username: "beekeeper",
      email: "invalid-email",
      password: "secret123",
    }).success,
    false,
  );

  assert.equal(
    RegisterRequestSchema.safeParse({
      username: "beekeeper",
      email: "beekeeper@example.com",
      password: "12345",
    }).success,
    false,
  );
});

test("RegisterResponseSchema validates registration response", () => {
  assert.equal(
    RegisterResponseSchema.safeParse({
      success: true,
      message: "User registered successfully!",
      user: validUser,
    }).success,
    true,
  );
});

test("LoginRequestSchema requires a non-empty password", () => {
  assert.equal(
    LoginRequestSchema.safeParse({
      email: "beekeeper@example.com",
      password: "x",
    }).success,
    true,
  );

  assert.equal(
    LoginRequestSchema.safeParse({
      email: "beekeeper@example.com",
      password: "",
    }).success,
    false,
  );
});

test("LoginResponseSchema validates login response", () => {
  assert.equal(
    LoginResponseSchema.safeParse({
      success: true,
      message: "Logged in successfully!",
      accessToken: "access-token",
      user: validUser,
    }).success,
    true,
  );
});

test("RefreshTokenResponseSchema validates refresh response", () => {
  assert.equal(
    RefreshTokenResponseSchema.safeParse({
      success: true,
      message: "Token refreshed",
      accessToken: "new-access-token",
      user: validUser,
    }).success,
    true,
  );
});

test("OAuthExchangeResponseSchema validates OAuth exchange response", () => {
  assert.equal(
    OAuthExchangeResponseSchema.safeParse({
      success: true,
      message: "Authentication successful",
      accessToken: "access-token",
      user: validUser,
    }).success,
    true,
  );
});

test("LogoutResponseSchema validates logout response", () => {
  assert.equal(
    LogoutResponseSchema.safeParse({
      success: true,
      message: "Logged out successfully",
    }).success,
    true,
  );
});

test("GetMeResponseSchema validates current-user response", () => {
  assert.equal(
    GetMeResponseSchema.safeParse({
      success: true,
      user: validUser,
    }).success,
    true,
  );
});

test("UpdateMeRequestSchema validates optional update fields", () => {
  assert.equal(UpdateMeRequestSchema.safeParse({}).success, true);

  assert.equal(
    UpdateMeRequestSchema.safeParse({
      username: "new-name",
    }).success,
    true,
  );

  assert.equal(
    UpdateMeRequestSchema.safeParse({
      email: "new@example.com",
      password: "newpassword",
    }).success,
    true,
  );

  assert.equal(
    UpdateMeRequestSchema.safeParse({
      password: "12345",
    }).success,
    false,
  );
});

test("UpdateMeResponseSchema validates update response", () => {
  assert.equal(
    UpdateMeResponseSchema.safeParse({
      success: true,
      message: "User updated successfully",
      user: validUser,
    }).success,
    true,
  );
});

test("Auth schemas reject unknown properties", () => {
  assert.equal(
    RegisterRequestSchema.safeParse({
      username: "beekeeper",
      email: "beekeeper@example.com",
      password: "secret123",
      isAdmin: true,
    }).success,
    false,
  );

  assert.equal(
    LoginRequestSchema.safeParse({
      email: "beekeeper@example.com",
      password: "secret123",
      extra: "unexpected",
    }).success,
    false,
  );

  assert.equal(
    GetMeResponseSchema.safeParse({
      success: true,
      user: validUser,
      accessToken: "unexpected-token",
    }).success,
    false,
  );
});
