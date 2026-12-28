import { vi, type Mock } from "vitest";
import httpClient from "@/lib/api/httpClient";
import { makeAxiosResponse } from "@/lib/utils/tests/axiosHelper";
import rawMember from "@/features/User/__tests__/fixtures/member.json";
import rawOtherMember from "@/features/User/__tests__/fixtures/member-other.json";
import type { CommunityMember } from "@/features/User/types/member";

vi.mock("@/lib/api/httpClient", () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    patch: vi.fn(),
    delete: vi.fn(),
  },
}));

import {
  getMember,
  getMyMember,
  getOtherMembers,
  updateMyMemberProfile,
  updateMyMemberUserbar,
} from "@/features/User/lib/api/member";

const mockGet = httpClient.get as Mock;
const mockPost = httpClient.post as Mock;
const mockPatch = httpClient.patch as Mock;
const member = rawMember as CommunityMember;
const otherMember = rawOtherMember as CommunityMember;

describe("member API", () => {
  it("should read the member of the signed-in account", async () => {
    mockGet.mockResolvedValueOnce(makeAxiosResponse(member));
    const { signal } = new AbortController();

    await expect(getMyMember(signal)).resolves.toEqual(member);
    expect(mockGet).toHaveBeenCalledWith("/community/members/me", { signal });
  });

  it("should read another member by account id", async () => {
    mockGet.mockResolvedValueOnce(makeAxiosResponse(otherMember));

    await expect(getMember(otherMember.userAccountId)).resolves.toEqual(
      otherMember
    );
    expect(mockGet).toHaveBeenCalledWith(
      `/community/members/${otherMember.userAccountId}`,
      { signal: undefined }
    );
  });

  describe("getOtherMembers", () => {
    beforeEach(() => {
      mockGet.mockResolvedValueOnce(
        makeAxiosResponse([otherMember], 200, "OK", {
          "x-total-count": "13",
          "x-total-pages": "2",
        })
      );
    });

    it("should search by trimmed username, sorted, with the pagination headers", async () => {
      await expect(
        getOtherMembers({ q: " bru ", page: 2, itemsPerPage: 12 })
      ).resolves.toEqual({
        items: [otherMember],
        totalItems: 13,
        totalPages: 2,
      });
      expect(mockGet).toHaveBeenCalledWith("/community/members/others", {
        params: {
          q: "bru",
          page: 2,
          itemsPerPage: 12,
          order: { username: "asc" },
        },
        signal: undefined,
      });
    });

    it("should not send a blank search", async () => {
      await getOtherMembers({ q: "   ", page: 1, itemsPerPage: 12 });

      expect(mockGet).toHaveBeenCalledWith("/community/members/others", {
        params: {
          q: undefined,
          page: 1,
          itemsPerPage: 12,
          order: { username: "asc" },
        },
        signal: undefined,
      });
    });
  });

  it("should update the profile with a merge patch", async () => {
    mockPatch.mockResolvedValueOnce(makeAxiosResponse(member));
    const payload = { city: "Lyon", quote: "" };

    await expect(updateMyMemberProfile(payload)).resolves.toEqual(member);
    expect(mockPatch).toHaveBeenCalledWith("/community/members/me", payload, {
      headers: { "Content-Type": "application/merge-patch+json" },
    });
  });

  it("should upload the userbar as form data", async () => {
    mockPost.mockResolvedValueOnce(makeAxiosResponse(member));
    const file = new File(["userbar"], "userbar.png", { type: "image/png" });

    await expect(updateMyMemberUserbar(file)).resolves.toEqual(member);

    const [url, body] = mockPost.mock.calls[0] as [string, FormData];
    expect(url).toBe("/community/members/me/userbar");
    expect(body.get("userbarFile")).toBe(file);
  });
});
