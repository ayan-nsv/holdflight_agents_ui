import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  BoostFacebookPostRequest,
  BoostInstagramPostRequest,
  BoostMetaPostRequest,
} from "@/lib/api/types/api.types";

export const metaAdsService = {
  /** GET /api/v1/me/adaccounts */
  getAdAccounts: (params: { company_id: string }) =>
    api.get<unknown>(ENDPOINTS.META_ADS.ADACCOUNTS, { params }).then((res) => res.data),
  /** POST /api/v1/boost */
  boostMetaPost: (data: BoostMetaPostRequest, params: { company_id: string }) =>
    api.post<unknown>(ENDPOINTS.META_ADS.BOOST, data, { params }).then((res) => res.data),
  /** POST /api/v1/boost/facebook-post */
  boostFacebookPost: (data: BoostFacebookPostRequest, params: { company_id: string }) =>
    api.post<unknown>(ENDPOINTS.META_ADS.FACEBOOK_POST, data, { params }).then((res) => res.data),
  /** POST /api/v1/boost/instagram-post */
  boostInstagramPost: (data: BoostInstagramPostRequest, params: { company_id: string }) =>
    api.post<unknown>(ENDPOINTS.META_ADS.INSTAGRAM_POST, data, { params }).then((res) => res.data),
  /** POST /api/v1/boost/{company_id}/post/{post_id}/recommendation */
  getBoostRecommendations: (companyId: string, postId: string) =>
    api.post<unknown>(ENDPOINTS.META_ADS.POST_RECOMMENDATION(companyId, postId)).then((res) => res.data),
  /** GET /api/v1/location_lookup */
  getLocationLookup: (params: { lat: string; lng: string; company_id: string }) =>
    api.get<unknown>(ENDPOINTS.META_ADS.LOCATION_LOOKUP, { params }).then((res) => res.data),
} as const;
