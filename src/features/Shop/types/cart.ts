import type { ApiResponse } from "@/lib/api/apiResponses";

export type Cart = ApiResponse<"GET /shop/me/cart">;

export type CartLine = Cart["items"][number];

export interface AddToCartPayload {
  productId: string;
  quantity: number;
}

export interface UpdateCartLinePayload {
  productId: string;
  quantity: number;
}
