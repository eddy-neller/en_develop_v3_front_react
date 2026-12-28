import type { ApiListItem } from "@/lib/api/apiResponses";

// Message du livre d'or.
export type Signature = ApiListItem<"GET /community/signatures">;

export interface SignatureListParams {
  page: number;
  itemsPerPage: number;
  order: {
    createdAt: "asc" | "desc";
  };
}

// Corps de `POST /community/signatures` : signer ne demande aucun compte.
export interface SignatureCreatePayload {
  auteur: string;
  message: string;
}
