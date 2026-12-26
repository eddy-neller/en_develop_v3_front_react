import { useEffect } from "react";
import { ArrowDownWideNarrow } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router";
import ErrorLoadingCard from "@/components/ErrorLoadingCard";
import LastPageRedirect from "@/components/LastPageRedirect";
import CategorySection from "@/components/category/CategorySection";
import JukeboxCategoryHeader from "@/features/Jukebox/components/JukeboxCategoryHeader";
import JukeboxSkeleton from "@/features/Jukebox/components/JukeboxSkeleton";
import JukeboxSubcategories from "@/features/Jukebox/components/JukeboxSubcategories";
import JukeboxTracklist from "@/features/Jukebox/components/JukeboxTracklist";
import {
  SONGS_PER_PAGE,
  useCategory,
  useSongs,
} from "@/features/Jukebox/hooks/useJukebox";
import type { JukeboxSong } from "@/features/Jukebox/types/jukebox";
import { songAnchor } from "@/features/Jukebox/utils/songLink";
import { isPastLastPage } from "@/lib/utils/pageParam";

interface JukeboxCardProps {
  categoryId: string;
  page: number;
  onPageChange: (page: number) => void;
  // Morceau chargé dans le lecteur de la page, joué ou en pause.
  readonly currentSongId?: string;
  readonly playing: boolean;
  // Lecture aléatoire du lecteur.
  readonly shuffle: boolean;
  // Lance le morceau `index` de `songs` ; `source` nomme la liste.
  onPlaySong: (
    songs: readonly JukeboxSong[],
    index: number,
    source: string
  ) => void;
  // Lance toute la liste, ou met en pause celle qui joue.
  onPlayList: (songs: readonly JukeboxSong[], source: string) => void;
  onToggleShuffle: () => void;
}

// La catégorie choisie : sa présentation, ses sous-catégories, puis ses
// morceaux, affichés page par page. Le lecteur reçoit la catégorie entière :
// la lecture, la suite et le mode aléatoire dépassent la page affichée.
export default function JukeboxCard({
  categoryId,
  page: requestedPage,
  onPageChange,
  currentSongId,
  playing,
  shuffle,
  onPlaySong,
  onPlayList,
  onToggleShuffle,
}: JukeboxCardProps) {
  const { t } = useTranslation("jukebox");
  const category = useCategory(categoryId);
  const songs = useSongs(categoryId);
  const { hash, key } = useLocation();
  // Morceau visé par l'URL (`#song-<id>`), depuis le titre du lecteur.
  const linkedIndex =
    songs.data?.findIndex((song) => hash === `#${songAnchor(song.id)}`) ?? -1;
  const isLinkedSongReady = linkedIndex >= 0 && category.isSuccess;

  // `key` change à chaque clic : cliquer de nouveau sur le titre y ramène.
  // Au centre : le haut et le bas de l'écran sont pris par l'en-tête et le
  // lecteur.
  useEffect(() => {
    if (!isLinkedSongReady) return;
    document
      .getElementById(hash.slice(1))
      ?.scrollIntoView?.({ block: "center" });
  }, [hash, key, isLinkedSongReady]);

  if (category.isPending || songs.isPending) return <JukeboxSkeleton />;
  if (category.isError || songs.isError) {
    return <ErrorLoadingCard message={t("errors.loadData")} />;
  }

  const allSongs = songs.data;
  const totalPages = Math.ceil(allSongs.length / SONGS_PER_PAGE);
  const page =
    linkedIndex >= 0
      ? Math.floor(linkedIndex / SONGS_PER_PAGE) + 1
      : requestedPage;

  if (isPastLastPage(page, totalPages)) {
    return (
      <LastPageRedirect totalPages={totalPages} isFetching={songs.isFetching} />
    );
  }

  const { hasChildren, nbChildren, title } = category.data;
  const firstIndex = (page - 1) * SONGS_PER_PAGE;
  const pageSongs = allSongs.slice(firstIndex, firstIndex + SONGS_PER_PAGE);
  const isCurrentCategory = allSongs.some((song) => song.id === currentSongId);
  // Une catégorie qui range ses morceaux dans ses sous-catégories n'a pas de
  // liste vide à montrer.
  const showSongs = allSongs.length > 0 || !hasChildren;
  const playSong = (index: number) =>
    onPlaySong(allSongs, firstIndex + index, title);

  return (
    <div className="flex flex-col gap-12">
      <JukeboxCategoryHeader
        category={category.data}
        playing={playing && isCurrentCategory}
        onPlay={
          allSongs.length > 0 ? () => onPlayList(allSongs, title) : undefined
        }
        shuffle={shuffle}
        onToggleShuffle={onToggleShuffle}
      />
      {hasChildren && (
        <JukeboxSubcategories parentId={categoryId} count={nbChildren} />
      )}
      {showSongs && (
        <CategorySection
          title={t("category.songs")}
          aside={
            <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <ArrowDownWideNarrow className="size-4" aria-hidden="true" />
              {t("category.sortedBy")}
            </span>
          }
        >
          <JukeboxTracklist
            songs={pageSongs}
            title={title}
            page={page}
            totalPages={totalPages}
            onPageChange={onPageChange}
            currentSongId={currentSongId}
            playing={playing}
            onPlaySong={playSong}
          />
        </CategorySection>
      )}
    </div>
  );
}
