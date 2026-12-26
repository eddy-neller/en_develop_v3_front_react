import { vi, type Mock } from "vitest";
import httpClient from "@/lib/api/httpClient";
import { makeAxiosResponse } from "@/lib/utils/tests/axiosHelper";
import rawCategories from "@/features/Jukebox/__tests__/fixtures/categories.json";
import rawCategory from "@/features/Jukebox/__tests__/fixtures/category.json";
import rawSongs from "@/features/Jukebox/__tests__/fixtures/songs.json";
import type {
  JukeboxCategory,
  JukeboxCategorySummary,
  JukeboxSong,
} from "@/features/Jukebox/types/jukebox";
vi.mock("@/lib/api/httpClient", () => ({
  default: {
    get: vi.fn(),
    patch: vi.fn(),
  },
}));
import {
  getCategories,
  getCategory,
  getCategorySongs,
  listenSong,
} from "@/features/Jukebox/lib/api/jukebox";

const mockGet = httpClient.get as Mock;
const mockPatch = httpClient.patch as Mock;
const categories = rawCategories as JukeboxCategorySummary[];
const category = rawCategory as JukeboxCategory;
const songs = rawSongs as JukeboxSong[];

describe("jukebox api", () => {
  it("should load the categories with the given filters", async () => {
    mockGet.mockResolvedValueOnce(makeAxiosResponse(categories));
    const params = {
      level: 0,
      itemsPerPage: 100,
      order: { title: "asc" as const },
    };
    const signal = new AbortController().signal;

    await expect(getCategories(params, signal)).resolves.toEqual(categories);
    expect(mockGet).toHaveBeenCalledWith("/community/jukebox/categories", {
      params,
      signal,
    });
  });

  it("should load a category", async () => {
    mockGet.mockResolvedValueOnce(makeAxiosResponse(category));

    await expect(getCategory(category.id)).resolves.toEqual(category);
    expect(mockGet).toHaveBeenCalledWith(
      `/community/jukebox/categories/${category.id}`,
      { signal: undefined }
    );
  });

  it("should load every song of a category", async () => {
    mockGet.mockResolvedValueOnce(makeAxiosResponse(songs));
    const signal = new AbortController().signal;

    await expect(getCategorySongs(category.id, signal)).resolves.toEqual(songs);
    expect(mockGet).toHaveBeenCalledWith(
      `/community/jukebox/categories/${category.id}/songs`,
      { signal }
    );
  });

  it("should count a listen of a song", async () => {
    mockPatch.mockResolvedValueOnce(makeAxiosResponse(null, 204));

    await expect(listenSong(songs[0].id)).resolves.toBeUndefined();
    expect(mockPatch).toHaveBeenCalledWith(
      `/community/jukebox/songs/${songs[0].id}/increment`,
      {},
      { headers: { "Content-Type": "application/merge-patch+json" } }
    );
  });
});
