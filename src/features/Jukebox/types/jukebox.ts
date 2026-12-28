import type { ApiListItem, ApiResponse } from "@/lib/api/apiResponses";

// Catégorie telle que la liste la renvoie. `level` vaut 0 et `parentId` est
// absent à la racine ; `nbSong` compte la catégorie seule, `nbSongTotal` toute sa
// branche, `nbChildren` ses sous-catégories directes.
export type JukeboxCategorySummary =
  ApiListItem<"GET /community/jukebox/categories">;

// Une catégorie lue seule porte sa description et sa place dans l'arbre
// (`ancestors` va de la racine au parent).
export type JukeboxCategory =
  ApiResponse<"GET /community/jukebox/categories/{id}">;

// `weight` : le poids du fichier, en octets. `duration` : « MM:SS », dont les
// minutes ne s'arrêtent pas à 59.
export type JukeboxSong =
  ApiListItem<"GET /community/jukebox/categories/{id}/songs">;

export interface JukeboxCategoryListParams {
  level?: number;
  parent?: string;
  itemsPerPage: number;
  order: { title: "asc" | "desc" };
}
