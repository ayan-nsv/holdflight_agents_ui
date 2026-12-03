import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";

export const eniroService = {
  /** GET /api/v1/eniro/search */
  eniroSearch: (params: { query: string; country?: string }) =>
    api.get<unknown>(ENDPOINTS.ENIRO.SEARCH, { params }).then((res) => res.data),
} as const;
