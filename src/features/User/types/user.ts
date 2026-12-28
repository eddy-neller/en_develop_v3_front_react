import type { ApiResponse } from "@/lib/api/apiResponses";

// Le compte connecté. Son profil public (ville, citation, userbar…) vit dans
// service_community : `CommunityMember`.
export type User = ApiResponse<"GET /users/me">;

export interface AuthUser {
  id: string;
  roles: string[];
}

// L'adresse du nouvel avatar, seule.
export type UserAvatarResponse = ApiResponse<"POST /users/me/avatar">;
