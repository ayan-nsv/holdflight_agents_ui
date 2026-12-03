import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  InstalledProductUpdateRequest,
} from "@/lib/api/types/api.types";

export const productsService = {
  /** GET /api/v1/products */
  listInstalledProducts: () =>
    api.get<unknown>(ENDPOINTS.PRODUCTS.LIST).then((res) => res.data),
  /** PUT /api/v1/products/{product_name} */
  updateInstalledProduct: (productName: string, data: InstalledProductUpdateRequest) =>
    api.put<unknown>(ENDPOINTS.PRODUCTS.BY_PRODUCT_NAME(productName), data).then((res) => res.data),
} as const;
