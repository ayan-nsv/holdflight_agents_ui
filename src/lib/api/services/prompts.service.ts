import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  GetPromptRequest,
  GetPromptResponse,
} from "@/lib/api/types/api.types";

export const promptsService = {
  /** POST /api/v1/get-prompt */
  getPrompt: (data: GetPromptRequest) =>
    api.post<GetPromptResponse>(ENDPOINTS.PROMPTS.GET_PROMPT, data).then((res) => res.data),
} as const;
