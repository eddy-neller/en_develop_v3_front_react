import { vi, type Mock } from "vitest";
import httpClient from "@/lib/api/httpClient";
import { makeAxiosResponse } from "@/lib/utils/tests/axiosHelper";
import rawCart from "@/features/Shop/__tests__/fixtures/cart.json";
import type { Cart } from "@/features/Shop/types/cart";

vi.mock("@/lib/api/httpClient", () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    patch: vi.fn(),
    delete: vi.fn(),
  },
}));

import {
  addToCart,
  clearCart,
  getCart,
  removeCartLine,
  updateCartLine,
} from "@/features/Shop/lib/api/cart";

const mockGet = httpClient.get as Mock;
const mockPost = httpClient.post as Mock;
const mockPatch = httpClient.patch as Mock;
const mockDelete = httpClient.delete as Mock;
const cart = rawCart as Cart;
const { productId } = cart.items[0];

describe("cart API", () => {
  it("should read the cart", async () => {
    mockGet.mockResolvedValueOnce(makeAxiosResponse(cart));

    await expect(getCart()).resolves.toEqual(cart);
    expect(mockGet).toHaveBeenCalledWith("/shop/me/cart");
  });

  it("should add a product and return the updated cart", async () => {
    mockPost.mockResolvedValueOnce(makeAxiosResponse(cart));
    const payload = { productId, quantity: 2 };

    await expect(addToCart(payload)).resolves.toEqual(cart);
    expect(mockPost).toHaveBeenCalledWith("/shop/me/cart/items", payload);
  });

  it("should send only the quantity when updating a line", async () => {
    mockPatch.mockResolvedValueOnce(makeAxiosResponse(cart));

    await expect(updateCartLine({ productId, quantity: 5 })).resolves.toEqual(
      cart
    );
    expect(mockPatch).toHaveBeenCalledWith(
      `/shop/me/cart/items/${productId}`,
      { quantity: 5 },
      { headers: { "Content-Type": "application/merge-patch+json" } }
    );
  });

  it("should remove a single line", async () => {
    mockDelete.mockResolvedValueOnce(makeAxiosResponse(null, 204));

    await removeCartLine(productId);

    expect(mockDelete).toHaveBeenCalledWith(`/shop/me/cart/items/${productId}`);
  });

  it("should clear the whole cart", async () => {
    mockDelete.mockResolvedValueOnce(makeAxiosResponse(null, 204));

    await clearCart();

    expect(mockDelete).toHaveBeenCalledWith("/shop/me/cart");
  });
});
