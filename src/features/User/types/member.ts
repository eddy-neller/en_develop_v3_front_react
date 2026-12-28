import type { ApiResponse } from "@/lib/api/apiResponses";

// Profil public d'un compte, tenu par service_community. Un champ est absent
// tant que le membre ne l'a pas rempli, ou tant que son pseudo n'est pas arrivé
// d'identity par le bus. `nbForumPost` compte les sujets ouverts et les réponses.
export type CommunityMember =
  ApiResponse<"GET /community/members/{userAccountId}">;

// Corps de `PATCH /community/members/me`. Un champ absent reste tel quel, une
// chaîne vide l'efface.
export interface CommunityMemberProfileUpdatePayload {
  city?: string;
  hobbies?: string;
  job?: string;
  quote?: string;
  signature?: string;
  website?: string;
}

// Paramètres de l'annuaire (`GET /community/members/others`). `q` cherche dans
// le pseudo, sans tenir compte de la casse.
export interface OtherMembersParams {
  q?: string;
  page: number;
  itemsPerPage: number;
}
