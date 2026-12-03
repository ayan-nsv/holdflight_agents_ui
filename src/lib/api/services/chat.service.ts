import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  ChatQuery,
  WrappedChatResponse,
} from "@/lib/api/types/api.types";

export const chatService = {
  /** POST /api/v1/chat/{company_id}/query */
  chatQuery: (companyId: string, data: ChatQuery) =>
    api.post<WrappedChatResponse>(ENDPOINTS.CHAT.QUERY(companyId), data).then((res) => res.data),
} as const;
