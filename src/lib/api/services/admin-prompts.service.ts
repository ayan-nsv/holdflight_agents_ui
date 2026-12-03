import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  AgentLanguage,
  AgentType,
  CategoryUpdate,
  PromptTemplateCreate,
  PromptTemplateListResponse,
  PromptTemplatePublish,
  PromptTemplateResponse,
  PromptTemplateUpdate,
} from "@/lib/api/types/api.types";

export const adminPromptsService = {
  /** POST /api/v1/admin/prompts */
  adminCreatePrompt: (data: PromptTemplateCreate) =>
    api.post<PromptTemplateResponse>(ENDPOINTS.ADMIN_PROMPTS.LIST, data).then((res) => res.data),
  /** GET /api/v1/admin/prompts */
  adminListPrompts: (params?: { category_id?: number | null; agent_type?: AgentType | null; language?: AgentLanguage | null; only_published?: boolean }) =>
    api.get<PromptTemplateListResponse>(ENDPOINTS.ADMIN_PROMPTS.LIST, { params }).then((res) => res.data),
  /** GET /api/v1/admin/prompts/{prompt_id} */
  adminGetPrompt: (promptId: string | number) =>
    api.get<PromptTemplateResponse>(ENDPOINTS.ADMIN_PROMPTS.BY_PROMPT_ID(promptId)).then((res) => res.data),
  /** PATCH /api/v1/admin/prompts/{prompt_id} */
  adminUpdatePrompt: (promptId: string | number, data: PromptTemplateUpdate) =>
    api.patch<PromptTemplateResponse>(ENDPOINTS.ADMIN_PROMPTS.BY_PROMPT_ID(promptId), data).then((res) => res.data),
  /** DELETE /api/v1/admin/prompts/{prompt_id} */
  adminDeletePrompt: (promptId: string | number) =>
    api.delete<CategoryUpdate>(ENDPOINTS.ADMIN_PROMPTS.BY_PROMPT_ID(promptId)).then((res) => res.data),
  /** POST /api/v1/admin/prompts/{prompt_id}/publish */
  adminPublishPrompt: (promptId: string | number, data: PromptTemplatePublish) =>
    api.post<PromptTemplateResponse>(ENDPOINTS.ADMIN_PROMPTS.PUBLISH(promptId), data).then((res) => res.data),
} as const;
