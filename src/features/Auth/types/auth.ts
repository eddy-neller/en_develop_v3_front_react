import type { ApiResponse } from "@/lib/api/apiResponses";

export type LangCode = "EN" | "FR";

export interface LoginCredentials {
  email: string;
  password: string;
}

// Seul `accessToken` sert : le front ne renouvelle pas la session.
export type LoginResponse = ApiResponse<"POST /auth/login">;

export interface JwtPayload {
  sub: string;
  roles: string[];
  exp: number;
}

export interface RegistrationPayload {
  email: string;
  username: string;
  password: string;
  confirmPassword: string;
  preferences?: {
    lang?: string;
  };
}

export interface ResendActivationEmailPayload {
  email: string;
}

export interface ValidateActivationPayload {
  token: string;
}

export interface PasswordResetRequestPayload {
  email: string;
}

export interface PasswordResetCheckPayload {
  token: string;
}

export interface PasswordResetConfirmPayload {
  token: string;
  newPassword: string;
  confirmNewPassword: string;
}
