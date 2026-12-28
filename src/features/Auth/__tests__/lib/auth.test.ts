import { vi, type Mock } from "vitest";
import httpClient from "@/lib/api/httpClient";
import { makeAxiosResponse } from "@/lib/utils/tests/axiosHelper";

vi.mock("@/lib/api/httpClient", () => ({ default: { post: vi.fn() } }));

import {
  checkPasswordResetToken,
  confirmPasswordReset,
  login,
  registration,
  requestPasswordReset,
  resendActivationEmail,
  validateActivation,
} from "@/features/Auth/lib/api/auth";

const mockPost = httpClient.post as Mock;

describe("auth API", () => {
  describe("login", () => {
    it("should return the tokens", async () => {
      const tokens = {
        accessToken: "jwt",
        refreshToken: "refresh",
        tokenType: "Bearer",
        expiresIn: 3600,
      };
      mockPost.mockResolvedValueOnce(makeAxiosResponse(tokens));

      await expect(
        login({ email: "anna@example.com", password: "Secret-123" })
      ).resolves.toEqual(tokens);
    });

    it("should trim the email but never the password", async () => {
      mockPost.mockResolvedValueOnce(makeAxiosResponse({}));

      await login({ email: " anna@example.com ", password: " Secret-123 " });

      expect(mockPost).toHaveBeenCalledWith("/auth/login", {
        email: "anna@example.com",
        password: " Secret-123 ",
      });
    });
  });

  describe("registration", () => {
    beforeEach(() => {
      mockPost.mockResolvedValueOnce(makeAxiosResponse(null, 204));
    });

    it("should create the account", async () => {
      const payload = {
        email: "anna@example.com",
        username: "anna",
        password: "Secret-123",
        confirmPassword: "Secret-123",
        preferences: { lang: "fr" },
      };

      await registration(payload);

      expect(mockPost).toHaveBeenCalledWith("/users/register", payload);
    });

    it("should ask for a new activation email with a trimmed address", async () => {
      await resendActivationEmail({ email: " anna@example.com " });

      expect(mockPost).toHaveBeenCalledWith(
        "/users/register/email-activation-request",
        { email: "anna@example.com" }
      );
    });

    it("should activate the account with its token", async () => {
      await validateActivation({ token: "activation-token" });

      expect(mockPost).toHaveBeenCalledWith("/users/register/validation", {
        token: "activation-token",
      });
    });
  });

  describe("password reset", () => {
    beforeEach(() => {
      mockPost.mockResolvedValueOnce(makeAxiosResponse(null, 204));
    });

    it("should request a reset with a trimmed address", async () => {
      await requestPasswordReset({ email: " anna@example.com " });

      expect(mockPost).toHaveBeenCalledWith("/users/reset-password/request", {
        email: "anna@example.com",
      });
    });

    it("should check the token", async () => {
      await checkPasswordResetToken({ token: "reset-token" });

      expect(mockPost).toHaveBeenCalledWith("/users/reset-password/check", {
        token: "reset-token",
      });
    });

    it("should confirm the new password", async () => {
      const payload = {
        token: "reset-token",
        newPassword: "New-secret-1",
        confirmNewPassword: "New-secret-1",
      };

      await confirmPasswordReset(payload);

      expect(mockPost).toHaveBeenCalledWith(
        "/users/reset-password/confirm",
        payload
      );
    });
  });
});
