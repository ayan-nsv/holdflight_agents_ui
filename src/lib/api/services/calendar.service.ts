import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  CalendarConfigCreate,
  CalendarConfigResponse,
  CalendarConfigUpdate,
} from "@/lib/api/types/api.types";

export const calendarService = {
  /** POST /api/v1/calendar/config */
  createCalendarConfig: (data: CalendarConfigCreate) =>
    api.post<CalendarConfigResponse>(ENDPOINTS.CALENDAR.CONFIG, data).then((res) => res.data),
  /** GET /api/v1/calendar/config/company/{company_id} */
  getCalendarConfigByCompany: (companyId: string) =>
    api.get<CalendarConfigResponse>(ENDPOINTS.CALENDAR.CONFIG_COMPANY_BY_COMPANY_ID(companyId)).then((res) => res.data),
  /** DELETE /api/v1/calendar/config/{config_uuid} */
  deleteCalendarConfig: (configUuid: string) =>
    api.delete<CalendarConfigResponse>(ENDPOINTS.CALENDAR.CONFIG_BY_CONFIG_UUID(configUuid)).then((res) => res.data),
  /** PATCH /api/v1/calendar/config/{config_uuid} */
  updateCalendarConfig: (configUuid: string, data: CalendarConfigUpdate) =>
    api.patch<CalendarConfigResponse>(ENDPOINTS.CALENDAR.CONFIG_BY_CONFIG_UUID(configUuid), data).then((res) => res.data),
} as const;
