import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  CategoryCreate,
  CategoryDetailResponse,
  CategoryListResponse,
  CategoryPublish,
  CategoryResponse,
  CategoryUpdate,
} from "@/lib/api/types/api.types";

export const adminCategoriesService = {
  /** GET /api/v1/admin/categories */
  adminListCategories: (params?: { search?: string | null }) =>
    api.get<CategoryListResponse>(ENDPOINTS.ADMIN_CATEGORIES.LIST, { params }).then((res) => res.data),
  /** POST /api/v1/admin/categories */
  adminCreateCategory: (data: CategoryCreate) =>
    api.post<CategoryResponse>(ENDPOINTS.ADMIN_CATEGORIES.LIST, data).then((res) => res.data),
  /** GET /api/v1/admin/categories/{category_id} */
  adminGetCategory: (categoryId: string | number) =>
    api.get<CategoryDetailResponse>(ENDPOINTS.ADMIN_CATEGORIES.BY_CATEGORY_ID(categoryId)).then((res) => res.data),
  /** PATCH /api/v1/admin/categories/{category_id} */
  adminUpdateCategory: (categoryId: string | number, data: CategoryUpdate) =>
    api.patch<CategoryResponse>(ENDPOINTS.ADMIN_CATEGORIES.BY_CATEGORY_ID(categoryId), data).then((res) => res.data),
  /** DELETE /api/v1/admin/categories/{category_id} */
  adminDeleteCategory: (categoryId: string | number) =>
    api.delete<CategoryUpdate>(ENDPOINTS.ADMIN_CATEGORIES.BY_CATEGORY_ID(categoryId)).then((res) => res.data),
  /** POST /api/v1/admin/categories/{category_id}/publish */
  adminPublishCategory: (categoryId: string | number, data: CategoryPublish) =>
    api.post<CategoryResponse>(ENDPOINTS.ADMIN_CATEGORIES.PUBLISH(categoryId), data).then((res) => res.data),
} as const;
