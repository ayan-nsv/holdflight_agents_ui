import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  ImageTypeRequest,
  ImageTypeResponse
} from "@/lib/api/types/api.types";

export const imageConfigService = {
  /** POST /api/v1/image/config */
  createImageSetting: (data: ImageTypeRequest) =>
    api.post<ImageTypeRequest>(ENDPOINTS.IMAGE_CONFIG.CREATE, data).then((res) => res.data),
  /** PUT /api/v1/image/config */
  updateImageSetting: (data: ImageTypeRequest) =>
    api.put<ImageTypeRequest>(ENDPOINTS.IMAGE_CONFIG.CREATE, data).then((res) => res.data),
  /** GET /api/v1/image/config/{company_id} */
  getImageSetting: (companyId: string) =>
    api.get<ImageTypeResponse>(ENDPOINTS.IMAGE_CONFIG.BY_COMPANY_ID(companyId)).then((res) => res.data),
} as const;
