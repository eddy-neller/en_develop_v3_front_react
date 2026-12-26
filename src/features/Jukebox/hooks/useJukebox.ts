import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  CATEGORIES_PER_MENU,
  getCategories,
  getCategory,
  getCategorySongs,
  listenSong,
} from "@/features/Jukebox/lib/api/jukebox";
import type {
  JukeboxCategoryListParams,
  JukeboxSong,
} from "@/features/Jukebox/types/jukebox";
import { jukeboxKeys } from "@/lib/utils/queryKeys";

// Découpage à l'écran : la catégorie est chargée en entier.
export const SONGS_PER_PAGE = 30;

const ROOT_CATEGORY_PARAMS: JukeboxCategoryListParams = {
  level: 0,
  itemsPerPage: CATEGORIES_PER_MENU,
  order: { title: "asc" },
};

// Les catégories racines, par intitulé.
export const useCategories = () => {
  return useQuery({
    queryKey: jukeboxKeys.categories(ROOT_CATEGORY_PARAMS),
    queryFn: ({ signal }) => getCategories(ROOT_CATEGORY_PARAMS, signal),
  });
};

// Sous-catégories directes d'une catégorie, par intitulé.
export const useSubcategories = (parentId: string) => {
  const params: JukeboxCategoryListParams = {
    parent: parentId,
    itemsPerPage: CATEGORIES_PER_MENU,
    order: { title: "asc" },
  };

  return useQuery({
    queryKey: jukeboxKeys.categories(params),
    queryFn: ({ signal }) => getCategories(params, signal),
  });
};

export const useCategory = (id: string | undefined) => {
  return useQuery({
    queryKey: jukeboxKeys.category(id),
    queryFn: ({ signal }) => {
      if (!id) throw new Error("ID not found.");
      return getCategory(id, signal);
    },
    enabled: !!id,
  });
};

// Tous les morceaux d'une catégorie, les plus écoutés d'abord ; la page
// n'en affiche que `SONGS_PER_PAGE` à la fois.
export const useSongs = (categoryId: string | undefined) => {
  return useQuery({
    queryKey: jukeboxKeys.songs(categoryId),
    queryFn: ({ signal }) => {
      if (!categoryId) throw new Error("ID not found.");
      return getCategorySongs(categoryId, signal);
    },
    enabled: !!categoryId,
  });
};

// Compte une écoute, puis l'ajoute au compteur du morceau dans les listes
// chargées, sans les recharger : relue, une liste se retrierait sur `nbListen`.
// Le lecteur joue une copie de sa liste : il continue d'une catégorie à
// l'autre, d'où toutes les listes et pas seulement celle affichée.
export const useSongListen = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => listenSong(id),
    onSuccess: (_data, id) => {
      queryClient.setQueriesData<JukeboxSong[]>(
        { queryKey: jukeboxKeys.songLists() },
        (songs) =>
          songs?.map((song) =>
            song.id === id ? { ...song, nbListen: song.nbListen + 1 } : song
          )
      );
    },
  });
};
