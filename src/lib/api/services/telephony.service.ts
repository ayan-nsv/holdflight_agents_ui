import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  BuyNumberRequest,
} from "@/lib/api/types/api.types";

export const telephonyService = {
  /** GET /api/v1/telephony/search-numbers */
  searchNumbers: (params?: { country_code?: string; limit?: number }) =>
    api.get<unknown>(ENDPOINTS.TELEPHONY.SEARCH_NUMBERS, { params }).then((res) => res.data),
  /** POST /api/v1/telephony/company/{company_uuid}/buy-and-link */
  buyAndLinkForCompany: (companyUuid: string, data: BuyNumberRequest) =>
    api.post<unknown>(ENDPOINTS.TELEPHONY.COMPANY_BUY_AND_LINK(companyUuid), data).then((res) => res.data),
  /** GET /api/v1/telephony/company/{company_uuid}/status */
  getTelephonyStatus: (companyUuid: string) =>
    api.get<unknown>(ENDPOINTS.TELEPHONY.COMPANY_STATUS(companyUuid)).then((res) => res.data),
} as const;
