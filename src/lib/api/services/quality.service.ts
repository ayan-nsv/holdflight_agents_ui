import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  BatchCallRequest,
  RatingPayload,
  ReportRequest,
} from "@/lib/api/types/api.types";

export const qualityService = {
  /** GET /api/v1/quality/calls */
  listQualityCalls: (params?: { company_id?: string | null }) =>
    api.get<unknown>(ENDPOINTS.QUALITY.CALLS, { params }).then((res) => res.data),
  /** GET /api/v1/quality/calls/{call_id} */
  getQualityCall: (callId: string) =>
    api.get<unknown>(ENDPOINTS.QUALITY.CALLS_BY_CALL_ID(callId)).then((res) => res.data),
  /** POST /api/v1/quality/calls/{call_id}/rate */
  rateQualityCall: (callId: string, data: RatingPayload) =>
    api.post<unknown>(ENDPOINTS.QUALITY.CALLS_RATE(callId), data).then((res) => res.data),
  /** POST /api/v1/quality/calls/batch */
  getQualityCallsBatch: (data: BatchCallRequest, params?: { company_id?: string | null }) =>
    api.post<unknown>(ENDPOINTS.QUALITY.CALLS_BATCH, data, { params }).then((res) => res.data),
  /** GET /api/v1/quality/companies */
  listCompaniesForAnalytics: (params?: { q?: string | null }) =>
    api.get<unknown>(ENDPOINTS.QUALITY.COMPANIES, { params }).then((res) => res.data),
  /** GET /api/v1/quality/agents */
  listAgentsForAnalytics: (params?: { q?: string | null }) =>
    api.get<unknown>(ENDPOINTS.QUALITY.AGENTS, { params }).then((res) => res.data),
  /** GET /api/v1/quality/dashboard */
  getQualityDashboardData: (params?: { agent_id?: string; period?: string; company_id?: string | null }) =>
    api.get<unknown>(ENDPOINTS.QUALITY.DASHBOARD, { params }).then((res) => res.data),
  /** GET /api/v1/quality/insights */
  getQualityInsights: (params?: { agent_id?: string; company_id?: string | null; period?: string | null }) =>
    api.get<unknown>(ENDPOINTS.QUALITY.INSIGHTS, { params }).then((res) => res.data),
  /** POST /api/v1/quality/generate-report */
  generateQualityReport: (data: ReportRequest, params?: { company_id?: string | null }) =>
    api.post<unknown>(ENDPOINTS.QUALITY.GENERATE_REPORT, data, { params }).then((res) => res.data),
  /** GET /api/v1/quality/export/csv */
  exportQualityCsv: (params?: { company_id?: string | null }) =>
    api.get<unknown>(ENDPOINTS.QUALITY.EXPORT_CSV, { params }).then((res) => res.data),
} as const;
