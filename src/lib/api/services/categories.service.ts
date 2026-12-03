import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  CategoryListResponse,
} from "@/lib/api/types/api.types";

export const categoriesService = {
  /** GET /api/v1/categories */
  listUserCategories: () =>
    api.get<CategoryListResponse>(ENDPOINTS.CATEGORIES.LIST).then((res) => res.data),
} as const;
