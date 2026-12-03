import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";

export const companiesService = {
  /** GET /api/v1/companies/users */
  getCompanyUsers: (params: { company_uuid: string }) =>
    api.get<unknown>(ENDPOINTS.COMPANIES.USERS, { params }).then((res) => res.data),
} as const;
