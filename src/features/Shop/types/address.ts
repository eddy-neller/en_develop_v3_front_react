import type { ApiResponse } from "@/lib/api/apiResponses";

export type ShopAddress = ApiResponse<"GET /shop/me/addresses/{id}">;

export interface ShopAddressCreatePayload {
  name: string;
  firstname: string;
  lastname: string;
  company?: string | null;
  address: string;
  zip: string;
  city: string;
  country: string;
  phone: string;
}

export type ShopAddressUpdatePayload = Partial<ShopAddressCreatePayload>;

export interface UpdateAddressVariables {
  id: string;
  data: ShopAddressUpdatePayload;
}
