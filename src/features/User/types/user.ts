// Compte tel que le renvoie `GET /users/me`. Le profil public (ville, citation,
// userbar…) vit dans service_community : `CommunityMember`.
export interface User {
  id: string;
  firstname?: string | null;
  lastname?: string | null;
  username: string;
  email: string;
  roles: string[];
  status: number;
  avatarUrl?: string | null;
  lastVisit: string;
  nbLogin: number;
  createdAt: string;
  updatedAt: string;
}

export interface AuthUser {
  id: string;
  roles: string[];
}

export interface UserLink {
  id: string;
  username: string;
}

export interface UserComment {
  id: string;
  username: string;
  roles: string[];
  citation: string;
  signature: string;
  avatarUrl: string;
  userbarUrl: string;
}

export interface UserContactCard {
  id: string;
  username: string;
  avatarUrl: string;
  lastVisit: string;
}

/** Response of `POST /users/me/avatar`: only the URL of the new avatar. */
export interface UserAvatarResponse {
  avatarUrl: string;
}
