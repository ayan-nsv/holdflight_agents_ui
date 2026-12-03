import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  CaptionRegenerateRequest,
  PlannerRequest,
  PlannerResponse,
  CaptionRegenerateResponse
} from "@/lib/api/types/api.types";

export const plannersService = {
  /** POST /api/v1/planners/{company_id}/linkedin */
  generateLinkedinPlanner: (companyId: string, data: PlannerRequest, params?: { tags?: unknown }) =>
    api.post<PlannerResponse>(ENDPOINTS.PLANNERS.LINKEDIN(companyId), data, { params }).then((res) => res.data),
  /** POST /api/v1/planners/{company_id}/facebook */
  generateFacebookPlanner: (companyId: string, data: PlannerRequest, params?: { tags?: unknown }) =>
    api.post<PlannerResponse>(ENDPOINTS.PLANNERS.FACEBOOK(companyId), data, { params }).then((res) => res.data),
  /** POST /api/v1/planners/{company_id}/instagram */
  generateInstagramPlanner: (companyId: string, data: PlannerRequest, params?: { tags?: unknown }) =>
    api.post<PlannerResponse>(ENDPOINTS.PLANNERS.INSTAGRAM(companyId), data, { params }).then((res) => res.data),
  /** POST /api/v1/planners/caption/regenerate */
  regenerateCaptionRoute: (data: CaptionRegenerateRequest, params?: { tags?: unknown }) =>
    api.post<CaptionRegenerateResponse>(ENDPOINTS.PLANNERS.CAPTION_REGENERATE, data, { params }).then((res) => res.data),
} as const;
