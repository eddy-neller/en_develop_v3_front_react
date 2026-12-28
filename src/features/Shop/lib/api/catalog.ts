import httpClient from "@/lib/api/httpClient";
import {
  readPaginationHeaders,
  type PaginatedResult,
} from "@/lib/api/pagination";
import type {
  CategoryListParams,
  ProductListParams,
  ShopCategory,
  ShopCategorySummary,
  ShopProductDetail,
  ShopProductSummary,
} from "@/features/Shop/types/catalog";

export const getCategories = async (
  params: CategoryListParams
): Promise<ShopCategorySummary[]> => {
  const response = await httpClient.get<ShopCategorySummary[]>(
    "/shop/categories",
    {
      params,
    }
  );

  return response.data;
};

export const getCategory = async (id: string): Promise<ShopCategory> => {
  const response = await httpClient.get<ShopCategory>(`/shop/categories/${id}`);

  return response.data;
};

export const getCategoryChildren = async (
  parentId: string
): Promise<ShopCategorySummary[]> => {
  return getCategories({
    parent: parentId,
    itemsPerPage: 100,
    order: { title: "asc" },
  });
};

export const getProducts = async (
  params: ProductListParams
): Promise<PaginatedResult<ShopProductSummary>> => {
  const response = await httpClient.get<ShopProductSummary[]>(
    "/shop/products",
    {
      params,
    }
  );

  return readPaginationHeaders(response.data, response.headers);
};

export const getProduct = async (id: string): Promise<ShopProductDetail> => {
  const response = await httpClient.get<ShopProductDetail>(
    `/shop/products/${id}`
  );

  return response.data;
};
