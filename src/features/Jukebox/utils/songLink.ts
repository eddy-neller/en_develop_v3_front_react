import type { JukeboxSong } from "@/features/Jukebox/types/jukebox";
import { categoryLink } from "@/lib/utils/categoryLink";

// Ancre d'un morceau dans la liste de sa catégorie.
export const songAnchor = (id: string): string => `song-${id}`;

// Lien vers un morceau dans sa liste. La page n'y figure pas : la liste la
// retrouve, car l'ordre change avec les écoutes.
export const songLink = ({
  id,
  categoryId,
}: Pick<JukeboxSong, "id" | "categoryId">): string =>
  `/jukebox${categoryLink(categoryId)}#${songAnchor(id)}`;
