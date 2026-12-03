import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  ConcurrencyAlertRecipientsRequest,
  OutboundCallRequest,
  UsageWarningCheckRequest,
  UsageWarningCheckResponse,
} from "@/lib/api/types/api.types";

export const adminService = {
  /** GET /api/v1/admin/pending-users */
  getPendingUsers: () =>
    api.get<unknown>(ENDPOINTS.ADMIN.PENDING_USERS).then((res) => res.data),
  /** POST /api/v1/admin/pending-users/approve */
  approvePendingUsers: (params: { user_id: string }) =>
    api.post<unknown>(ENDPOINTS.ADMIN.PENDING_USERS_APPROVE, undefined, { params }).then((res) => res.data),
  /** DELETE /api/v1/admin/pending-users/reject */
  rejectPendingUsers: (params: { user_id: string }) =>
    api.delete<unknown>(ENDPOINTS.ADMIN.PENDING_USERS_REJECT, { params }).then((res) => res.data),
  /** GET /api/v1/admin/pending-onboarding */
  getPendingOnboardingUsers: () =>
    api.get<unknown>(ENDPOINTS.ADMIN.PENDING_ONBOARDING).then((res) => res.data),
  /** POST /api/v1/admin/pending-onboarding/approve */
  approvePendingOnboardingUser: (params: { user_id: string }) =>
    api.post<unknown>(ENDPOINTS.ADMIN.PENDING_ONBOARDING_APPROVE, undefined, { params }).then((res) => res.data),
  /** GET /api/v1/admin/concurrency-alert-recipients */
  getConcurrencyAlertRecipientsEndpoint: () =>
    api.get<unknown>(ENDPOINTS.ADMIN.CONCURRENCY_ALERT_RECIPIENTS).then((res) => res.data),
  /** POST /api/v1/admin/concurrency-alert-recipients */
  setConcurrencyAlertRecipients: (data: ConcurrencyAlertRecipientsRequest) =>
    api.post<unknown>(ENDPOINTS.ADMIN.CONCURRENCY_ALERT_RECIPIENTS, data).then((res) => res.data),
  /** DELETE /api/v1/admin/concurrency-alert-recipients */
  deleteConcurrencyAlertRecipientEndpoint: (params: { email: string }) =>
    api.delete<unknown>(ENDPOINTS.ADMIN.CONCURRENCY_ALERT_RECIPIENTS, { params }).then((res) => res.data),
  /** POST /api/v1/admin/outbound-call */
  triggerOutboundCall: (data: OutboundCallRequest) =>
    api.post<unknown>(ENDPOINTS.ADMIN.OUTBOUND_CALL, data).then((res) => res.data),
  /** GET /api/v1/admin/status-emails */
  listStatusEmails: (params?: { all_companies?: boolean; company_id?: string | null; template?: "down" | "restored" | "blank" | null; start_time?: string | null; end_time?: string | null; limit?: number; offset?: number }) =>
    api.get<unknown>(ENDPOINTS.ADMIN.STATUS_EMAILS, { params }).then((res) => res.data),
  /** POST /api/v1/admin/company/{eco_id}/usage-warning/check */
  checkCompanyUsageWarning: (ecoId: string, data: UsageWarningCheckRequest) =>
    api.post<UsageWarningCheckResponse>(ENDPOINTS.ADMIN.COMPANY_USAGE_WARNING_CHECK(ecoId), data).then((res) => res.data),
} as const;
