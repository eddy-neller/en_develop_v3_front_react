import "@/lib/utils/tests/mocks/mockAuthHelper";
import "@/lib/utils/tests/mocks/mockRouterHelper";
import { toast } from "@/lib/utils/tests/mocks/mockToastHelper";
import {
  navigate,
  setLocation,
} from "@/lib/utils/tests/mocks/mockRouterHelper";
import { act, waitFor } from "@testing-library/react";
import { renderHookTest } from "@/lib/utils/tests/renderHook";
import {
  useAuthUser,
  useIsAuthenticated,
} from "@/features/Auth/hooks/useAuthSession";
import { readRequestedPath } from "@/features/Auth/utils/requestedPath";
import rawCart from "@/features/Shop/__tests__/fixtures/cart.json";
import rawProduct from "@/features/Shop/__tests__/fixtures/product.json";
import type { Cart } from "@/features/Shop/types/cart";
import type { ShopProductDetail } from "@/features/Shop/types/catalog";

vi.mock("@/features/Shop/lib/api/cart", () => ({
  addToCart: vi.fn(),
}));

import { addToCart } from "@/features/Shop/lib/api/cart";
import { useAddToCartAction } from "@/features/Shop/hooks/useAddToCartAction";

const cart = rawCart as Cart;
const product: ShopProductDetail = rawProduct;

describe("useAddToCartAction", () => {
  const setup = (isAuthenticated: boolean) => {
    vi.mocked(useIsAuthenticated).mockReturnValue(isAuthenticated);
    vi.mocked(useAuthUser).mockReturnValue(
      isAuthenticated ? { id: "user-1", roles: [] } : null
    );
    return renderHookTest({ useHook: () => useAddToCartAction() });
  };

  beforeEach(() => {
    setLocation({ pathname: "/products", search: "?cat=books&page=2" });
  });

  describe("as a guest", () => {
    it("should ask to sign in without calling the API", () => {
      const { result } = setup(false);

      act(() => result.current.handleAddToCart(product.id));

      expect(toast.info).toHaveBeenCalledWith(
        "Sign in to add a product to your cart."
      );
      expect(addToCart).not.toHaveBeenCalled();
    });

    it("should let the login page bring the guest back to the same list", () => {
      const { result } = setup(false);

      act(() => result.current.handleAddToCart(product.id));

      expect(navigate).toHaveBeenCalledExactlyOnceWith("/login", {
        state: expect.anything(),
      });
      // Lu comme le fait la connexion : catégorie et page comprises.
      const [, options] = navigate.mock.calls[0] as [
        string,
        { state: unknown },
      ];
      expect(readRequestedPath(options.state)).toBe(
        "/products?cat=books&page=2"
      );
    });
  });

  describe("as a member", () => {
    it("should add one product by default and stay on the page", async () => {
      vi.mocked(addToCart).mockResolvedValueOnce(cart);
      const { result } = setup(true);

      act(() => result.current.handleAddToCart(product.id));

      await waitFor(() =>
        expect(toast.success).toHaveBeenCalledWith("Product added to cart")
      );
      expect(addToCart).toHaveBeenCalledExactlyOnceWith({
        productId: product.id,
        quantity: 1,
      });
      expect(navigate).not.toHaveBeenCalled();
    });

    it("should add the chosen quantity", async () => {
      vi.mocked(addToCart).mockResolvedValueOnce(cart);
      const { result } = setup(true);

      act(() => result.current.handleAddToCart(product.id, 3));

      await waitFor(() =>
        expect(addToCart).toHaveBeenCalledExactlyOnceWith({
          productId: product.id,
          quantity: 3,
        })
      );
    });

    it("should report the update until the API answers", async () => {
      let answer: (value: Cart) => void = () => {};
      vi.mocked(addToCart).mockReturnValueOnce(
        new Promise((resolve) => {
          answer = resolve;
        })
      );
      const { result } = setup(true);
      expect(result.current.isMutating).toBe(false);

      act(() => result.current.handleAddToCart(product.id));
      await waitFor(() => expect(result.current.isMutating).toBe(true));

      answer(cart);
      await waitFor(() => expect(result.current.isMutating).toBe(false));
    });
  });
});
