import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";

export const healthService = {
  /** GET /health */
  healthCheck: () =>
    api.get<unknown>(ENDPOINTS.HEALTH.CHECK).then((res) => res.data),
} as const;
