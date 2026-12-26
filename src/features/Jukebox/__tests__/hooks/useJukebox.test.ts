import { waitFor } from "@testing-library/react";
import { QueryClient } from "@tanstack/react-query";
import { renderHookTest } from "@/lib/utils/tests/renderHook";
import rawCategories from "@/features/Jukebox/__tests__/fixtures/categories.json";
import rawChildren from "@/features/Jukebox/__tests__/fixtures/categories-children.json";
import rawCategory from "@/features/Jukebox/__tests__/fixtures/category.json";
import rawSongs from "@/features/Jukebox/__tests__/fixtures/songs.json";
import type {
  JukeboxCategory,
  JukeboxCategorySummary,
  JukeboxSong,
} from "@/features/Jukebox/types/jukebox";
import { jukeboxKeys } from "@/lib/utils/queryKeys";
vi.mock("@/features/Jukebox/lib/api/jukebox", () => ({
  CATEGORIES_PER_MENU: 100,
  getCategories: vi.fn(),
  getCategory: vi.fn(),
  getCategorySongs: vi.fn(),
  listenSong: vi.fn(),
}));
import {
  getCategories,
  getCategory,
  getCategorySongs,
  listenSong,
} from "@/features/Jukebox/lib/api/jukebox";
import {
  useCategories,
  useCategory,
  useSongListen,
  useSongs,
  useSubcategories,
} from "@/features/Jukebox/hooks/useJukebox";

const categories = rawCategories as JukeboxCategorySummary[];
const category = rawCategory as JukeboxCategory;
const children = rawChildren as JukeboxCategorySummary[];
const songs = rawSongs as JukeboxSong[];
const rootParams = {
  level: 0,
  itemsPerPage: 100,
  order: { title: "asc" as const },
};
describe("useCategories", () => {
  const setup = () => renderHookTest({ useHook: () => useCategories() });

  it("should load the root categories, by title", async () => {
    vi.mocked(getCategories).mockResolvedValueOnce(categories);
    const { result, queryClient } = setup();

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(getCategories).toHaveBeenCalledWith(
      rootParams,
      expect.any(AbortSignal)
    );
    expect(
      queryClient.getQueryData(jukeboxKeys.categories(rootParams))
    ).toEqual(categories);
  });

  it("should expose loading errors", async () => {
    vi.mocked(getCategories).mockRejectedValueOnce(new Error("Failed"));
    const { result } = setup();

    await waitFor(() => expect(result.current.isError).toBe(true));
  });
});

describe("useSubcategories", () => {
  const rockId = categories[2].id;
  const childParams = {
    parent: rockId,
    itemsPerPage: 100,
    order: { title: "asc" as const },
  };

  it("should load the direct subcategories, by title", async () => {
    vi.mocked(getCategories).mockResolvedValueOnce(children);
    const { result, queryClient } = renderHookTest({
      useHook: () => useSubcategories(rockId),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(getCategories).toHaveBeenCalledWith(
      childParams,
      expect.any(AbortSignal)
    );
    expect(
      queryClient.getQueryData(jukeboxKeys.categories(childParams))
    ).toEqual(children);
  });

  it("should expose loading errors", async () => {
    vi.mocked(getCategories).mockRejectedValueOnce(new Error("Failed"));
    const { result } = renderHookTest({
      useHook: () => useSubcategories(rockId),
    });

    await waitFor(() => expect(result.current.isError).toBe(true));
  });
});

describe("useCategory", () => {
  const setup = () =>
    renderHookTest({ useHook: () => useCategory(category.id) });

  it("should load a category", async () => {
    vi.mocked(getCategory).mockResolvedValueOnce(category);
    const { result, queryClient } = setup();

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(getCategory).toHaveBeenCalledWith(
      category.id,
      expect.any(AbortSignal)
    );
    expect(queryClient.getQueryData(jukeboxKeys.category(category.id))).toEqual(
      category
    );
  });

  it("should expose loading errors", async () => {
    vi.mocked(getCategory).mockRejectedValueOnce(new Error("Not found"));
    const { result } = setup();

    await waitFor(() => expect(result.current.isError).toBe(true));
  });

  it("should not fetch without an id", () => {
    const { result } = renderHookTest({
      useHook: () => useCategory(undefined),
    });

    expect(result.current.fetchStatus).toBe("idle");
    expect(getCategory).not.toHaveBeenCalled();
  });
});

describe("useSongs", () => {
  const setup = () => renderHookTest({ useHook: () => useSongs(category.id) });

  it("should load every song of the category", async () => {
    vi.mocked(getCategorySongs).mockResolvedValueOnce(songs);
    const { result, queryClient } = setup();

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(getCategorySongs).toHaveBeenCalledWith(
      category.id,
      expect.any(AbortSignal)
    );
    expect(queryClient.getQueryData(jukeboxKeys.songs(category.id))).toEqual(
      songs
    );
  });

  it("should expose loading errors", async () => {
    vi.mocked(getCategorySongs).mockRejectedValueOnce(new Error("Failed"));
    const { result } = setup();

    await waitFor(() => expect(result.current.isError).toBe(true));
  });

  it("should not fetch without a category", () => {
    const { result } = renderHookTest({
      useHook: () => useSongs(undefined),
    });

    expect(result.current.fetchStatus).toBe("idle");
    expect(getCategorySongs).not.toHaveBeenCalled();
  });
});

describe("useSongListen", () => {
  // Sans observateur, une liste mise en cache doit y rester le temps du test.
  const setup = () =>
    renderHookTest({
      useHook: () => useSongListen(),
      queryClient: new QueryClient({
        defaultOptions: { queries: { retry: false, gcTime: Infinity } },
      }),
    });

  it("should count a listen and add it to the cached list without a refetch", async () => {
    vi.mocked(listenSong).mockResolvedValueOnce(undefined);
    const { result, queryClient } = setup();
    const key = jukeboxKeys.songs(category.id);
    queryClient.setQueryData(key, songs);
    const invalidateSpy = vi.spyOn(queryClient, "invalidateQueries");

    result.current.mutate(songs[1].id);

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(listenSong).toHaveBeenCalledWith(songs[1].id);
    expect(
      queryClient.getQueryData<JukeboxSong[]>(key)?.map((song) => song.nbListen)
    ).toEqual([7375, 246, 1]);
    expect(invalidateSpy).not.toHaveBeenCalled();
  });

  it("should update the song on every cached list, whatever its category", async () => {
    vi.mocked(listenSong).mockResolvedValueOnce(undefined);
    const { result, queryClient } = setup();
    const otherKey = jukeboxKeys.songs(categories[1].id);
    const shownKey = jukeboxKeys.songs(category.id);
    queryClient.setQueryData(otherKey, songs);
    queryClient.setQueryData(shownKey, songs);

    result.current.mutate(songs[0].id);

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    for (const key of [otherKey, shownKey]) {
      expect(queryClient.getQueryData<JukeboxSong[]>(key)?.[0].nbListen).toBe(
        7376
      );
    }
  });

  it("should leave an uncached list alone", async () => {
    vi.mocked(listenSong).mockResolvedValueOnce(undefined);
    const { result, queryClient } = setup();

    result.current.mutate(songs[0].id);

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(
      queryClient.getQueryData(jukeboxKeys.songs(category.id))
    ).toBeUndefined();
  });

  it("should expose a failed count", async () => {
    vi.mocked(listenSong).mockRejectedValueOnce(new Error("Failed"));
    const { result } = setup();

    result.current.mutate(songs[0].id);

    await waitFor(() => expect(result.current.isError).toBe(true));
  });
});
