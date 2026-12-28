import type { ApiListItem, ApiResponse } from "@/lib/api/apiResponses";

export type PartnerSummary = ApiListItem<"GET /community/partners">;

export type Partner = ApiResponse<"GET /community/partners/{id}">;

export interface PartnerCreatePayload {
  title: string;
  url: string;
  description: { en: string; fr?: string };
  userAccountId: string;
}

export interface PartnerImagePayload {
  id: string;
  imageFile: File;
}

export interface PartnerListParams {
  page: number;
  itemsPerPage: number;
  order: { nbClic: "asc" | "desc" };
}
