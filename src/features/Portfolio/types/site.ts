import type { ApiListItem, ApiResponse } from "@/lib/api/apiResponses";

// Site du portfolio tel que le renvoie la liste.
export type SiteSummary = ApiListItem<"GET /community/sites">;

// `role` et `description` arrivent dans la langue de `Accept-Language` (repli
// anglais). `date` : le jour de réalisation, au format `Y-m-d`.
export type Site = ApiResponse<"GET /community/sites/{id}">;

export interface SiteListParams {
  page: number;
  itemsPerPage: number;
  order: {
    date: "asc" | "desc";
  };
}
