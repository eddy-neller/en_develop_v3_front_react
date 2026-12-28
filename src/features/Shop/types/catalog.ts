import type { ApiListItem, ApiResponse } from "@/lib/api/apiResponses";

// Catégorie telle que la liste la renvoie.
export type ShopCategorySummary = ApiListItem<"GET /shop/categories">;

// Une catégorie lue seule porte aussi sa description et sa place dans l'arbre.
export type ShopCategory = ApiResponse<"GET /shop/categories/{id}">;

export type ShopProductSummary = ApiListItem<"GET /shop/products">;

export type ShopProductDetail = ApiResponse<"GET /shop/products/{id}">;

export interface CategoryListParams {
  level?: number;
  parent?: string;
  root?: boolean;
  page?: number;
  itemsPerPage?: number;
  order?: {
    title?: "asc" | "desc";
    level?: "asc" | "desc";
    nbProduct?: "asc" | "desc";
    createdAt?: "asc" | "desc";
  };
}

export interface ProductListParams {
  category?: string;
  page?: number;
  itemsPerPage?: number;
  order?: {
    title?: "asc" | "desc";
    price?: "asc" | "desc";
    createdAt?: "asc" | "desc";
    "category.title"?: "asc" | "desc";
  };
}
