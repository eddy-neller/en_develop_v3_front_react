import type { ApiListItem, ApiResponse } from "@/lib/api/apiResponses";

// Catégorie telle que la liste la renvoie. `level` vaut 0 et `parentId` est
// absent à la racine ; `nbImage` compte la catégorie seule, `nbImageTotal` toute sa
// branche, `nbChildren` ses sous-catégories directes.
export type GalleryCategorySummary =
  ApiListItem<"GET /community/gallery/categories">;

// Une catégorie lue seule porte sa description et sa place dans l'arbre
// (`ancestors` va de la racine au parent).
export type GalleryCategory =
  ApiResponse<"GET /community/gallery/categories/{id}">;

// `weight` : le poids du fichier, en octets.
export type GalleryImage = ApiListItem<"GET /community/gallery/images">;

export interface GalleryCategoryListParams {
  level?: number;
  parent?: string;
  itemsPerPage: number;
  order: { title: "asc" | "desc" };
}

export interface GalleryImageListParams {
  category: string;
  // Étend la liste à toute la branche sous `category`.
  includeSubcategories?: boolean;
  page: number;
  itemsPerPage: number;
  order: { nbView: "asc" | "desc" };
}
