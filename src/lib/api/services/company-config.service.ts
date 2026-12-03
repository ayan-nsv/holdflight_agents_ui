import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  CompanyConfigCreate,
  CompanyConfigResponse,
  CompanyConfigUpdate,
  NotificationConfigRequest,
  NotificationConfigResponse,
} from "@/lib/api/types/api.types";

export const companyConfigService = {
  /** POST /api/v1/company/config */
  createCompanyConfig: (data: CompanyConfigCreate) =>
    api.post<CompanyConfigResponse>(ENDPOINTS.COMPANY_CONFIG.CREATE, data).then((res) => res.data),
  /** GET /api/v1/company/config/company/{company_id} */
  getCompanyConfigByCompany: (companyId: string) =>
    api.get<CompanyConfigResponse>(ENDPOINTS.COMPANY_CONFIG.COMPANY_BY_COMPANY_ID(companyId)).then((res) => res.data),
  /** DELETE /api/v1/company/config/{config_uuid} */
  deleteCompanyConfig: (configUuid: string, params: { company_uuid: string }) =>
    api.delete<CompanyConfigResponse>(ENDPOINTS.COMPANY_CONFIG.BY_CONFIG_UUID(configUuid), { params }).then((res) => res.data),
  /** PUT /api/v1/company/config/{config_uuid} */
  updateCompanyConfig: (configUuid: string, data: CompanyConfigUpdate) =>
    api.put<CompanyConfigResponse>(ENDPOINTS.COMPANY_CONFIG.BY_CONFIG_UUID(configUuid), data).then((res) => res.data),
  /** POST /api/v1/company/config/notification */
  updateNotificationConfig: (data: NotificationConfigRequest) =>
    api.post<NotificationConfigResponse>(ENDPOINTS.COMPANY_CONFIG.NOTIFICATION, data).then((res) => res.data),
  /** GET /api/v1/company/config/notification/{company_id} */
  getNotificationConfig: (companyId: string) =>
    api.get<NotificationConfigResponse>(ENDPOINTS.COMPANY_CONFIG.NOTIFICATION_BY_COMPANY_ID(companyId)).then((res) => res.data),
} as const;
