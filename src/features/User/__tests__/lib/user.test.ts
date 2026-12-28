import { vi, type Mock } from "vitest";
import httpClient from "@/lib/api/httpClient";
import { makeAxiosResponse } from "@/lib/utils/tests/axiosHelper";
import rawUser from "@/features/User/__tests__/fixtures/user-member.json";
import type { User } from "@/features/User/types/user";

vi.mock("@/lib/api/httpClient", () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    patch: vi.fn(),
    delete: vi.fn(),
  },
}));

import {
  getMe,
  getUser,
  updateAvatar,
  updatePassword,
} from "@/features/User/lib/api/user";

const mockGet = httpClient.get as Mock;
const mockPost = httpClient.post as Mock;
const mockPatch = httpClient.patch as Mock;
const user = rawUser as User;

describe("user API", () => {
  it("should read the signed-in account", async () => {
    mockGet.mockResolvedValueOnce(makeAxiosResponse(user));

    await expect(getMe()).resolves.toEqual(user);
    expect(mockGet).toHaveBeenCalledWith("/users/me");
  });

  it("should read an account by id", async () => {
    mockGet.mockResolvedValueOnce(makeAxiosResponse(user));

    await expect(getUser(user.id)).resolves.toEqual(user);
    expect(mockGet).toHaveBeenCalledWith(`/users/${user.id}`);
  });

  it("should change the password with a merge patch", async () => {
    mockPatch.mockResolvedValueOnce(makeAxiosResponse(null, 204));
    const payload = {
      currentPassword: "Secret-123",
      newPassword: "New-secret-1",
      confirmNewPassword: "New-secret-1",
    };

    await expect(updatePassword(payload)).resolves.toBeUndefined();
    expect(mockPatch).toHaveBeenCalledWith(
      "/users/me/update-password",
      payload,
      { headers: { "Content-Type": "application/merge-patch+json" } }
    );
  });

  it("should upload the avatar as form data", async () => {
    const response = { avatarUrl: "/uploads/avatar.png" };
    mockPost.mockResolvedValueOnce(makeAxiosResponse(response));
    const file = new File(["avatar"], "avatar.png", { type: "image/png" });

    await expect(updateAvatar(file)).resolves.toEqual(response);

    const [url, body] = mockPost.mock.calls[0] as [string, FormData];
    expect(url).toBe("/users/me/avatar");
    expect(body.get("avatarFile")).toBe(file);
  });
});
