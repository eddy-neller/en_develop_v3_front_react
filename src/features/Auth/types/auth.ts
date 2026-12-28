export type LangCode = "EN" | "FR";

export interface LoginCredentials {
  email: string;
  password: string;
}

// Réponse de `POST /auth/login`. Seul `accessToken` sert : le front ne
// renouvelle pas la session.
export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
}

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
