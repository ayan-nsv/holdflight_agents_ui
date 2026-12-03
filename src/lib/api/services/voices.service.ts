import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";

export const voicesService = {
  /** GET /api/v1/voices/languages */
  getAvailableLanguages: () =>
    api.get<unknown>(ENDPOINTS.VOICES.LANGUAGES).then((res) => res.data),
  /** GET /api/v1/voices */
  getVoicesByLanguage: (params: { language: string }) =>
    api.get<unknown>(ENDPOINTS.VOICES.LIST, { params }).then((res) => res.data),
} as const;
