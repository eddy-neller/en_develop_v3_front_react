import httpClient from "@/lib/api/httpClient";
import type {
  JukeboxCategory,
  JukeboxCategoryListParams,
  JukeboxCategorySummary,
  JukeboxSong,
} from "@/features/Jukebox/types/jukebox";

// Une page de l'API au plus : les listes de catégories ne paginent pas.
export const CATEGORIES_PER_MENU = 100;

export const getCategories = async (
  params: JukeboxCategoryListParams,
  signal?: AbortSignal
): Promise<JukeboxCategorySummary[]> => {
  const response = await httpClient.get<JukeboxCategorySummary[]>(
    "/community/jukebox/categories",
    { params, signal }
  );

  return response.data;
};

export const getCategory = async (
  id: string,
  signal?: AbortSignal
): Promise<JukeboxCategory> => {
  const response = await httpClient.get<JukeboxCategory>(
    `/community/jukebox/categories/${id}`,
    { signal }
  );

  return response.data;
};

// Tous les morceaux d'une catégorie, les plus écoutés d'abord : cette route ne
// pagine pas, pour que le lecteur puisse jouer la catégorie entière.
export const getCategorySongs = async (
  categoryId: string,
  signal?: AbortSignal
): Promise<JukeboxSong[]> => {
  const response = await httpClient.get<JukeboxSong[]>(
    `/community/jukebox/categories/${categoryId}/songs`,
    { signal }
  );

  return response.data;
};

// Compte une écoute du morceau ; le back répond 204 sans corps.
export const listenSong = async (id: string): Promise<void> => {
  await httpClient.patch(
    `/community/jukebox/songs/${id}/increment`,
    {},
    { headers: { "Content-Type": "application/merge-patch+json" } }
  );
};
