import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import { ThemeResponse } from "../types/api.types";

export const themesService = {
  /** GET /api/v1/themes/{company_id}/{month_id} */
  getTheme: (companyId: string, monthId: number) =>
    api.get<ThemeResponse>(ENDPOINTS.THEMES.BY_COMPANY_AND_MONTH(companyId, monthId)).then((res) => res.data),
  /** POST /api/v1/themes/{company_id}/{month_id}/regenerate */
  regenerateMonthTheme: (companyId: string, monthId: string | number) =>
    api.post<unknown>(ENDPOINTS.THEMES.REGENERATE(companyId, monthId)).then((res) => res.data),
  /** POST /api/v1/themes/{company_id}/generate-all */
  generateAllThemesRoute: (companyId: string) =>
    api.post<unknown>(ENDPOINTS.THEMES.GENERATE_ALL(companyId)).then((res) => res.data),
  /** GET /api/v1/themes/{company_id} */
  getAllThemes: (companyId: string) =>
    api.get<unknown>(ENDPOINTS.THEMES.BY_COMPANY_ID(companyId)).then((res) => res.data),
} as const;
