import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";

export const callConcurrencyService = {
  /** GET /api/v1/call-concurrency/today */
  getCallConcurrencyToday: () =>
    api.get<unknown>(ENDPOINTS.CALL_CONCURRENCY.TODAY).then((res) => res.data),
  /** GET /api/v1/call-concurrency/history */
  getCallConcurrencyHistory: (params?: { days?: number }) =>
    api.get<unknown>(ENDPOINTS.CALL_CONCURRENCY.HISTORY, { params }).then((res) => res.data),
} as const;
