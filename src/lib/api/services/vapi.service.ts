import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  Body_link_dictionary_to_prompt_api_v1_vapi_dictionaries__dictionary_id__link_post,
  CreateDictionaryRequest,
} from "@/lib/api/types/api.types";

export const vapiService = {
  /** POST /api/v1/tool-call */
  handleVapiTool: (data: Record<string, unknown>) =>
    api.post<unknown>(ENDPOINTS.VAPI.TOOL_CALL, data).then((res) => res.data),
  /** POST /api/v1/vapi/inbound/{agent_uuid} */
  handleVapiInbound: (agentUuid: string) =>
    api.post<unknown>(ENDPOINTS.VAPI.INBOUND_BY_AGENT_UUID(agentUuid)).then((res) => res.data),
  /** POST /api/v1/tts */
  tts: () =>
    api.post<unknown>(ENDPOINTS.VAPI.TTS).then((res) => res.data),
  /** GET /api/v1/vapi/prompts */
  listVapiPrompts: () =>
    api.get<unknown>(ENDPOINTS.VAPI.PROMPTS).then((res) => res.data),
  /** GET /api/v1/vapi/categories */
  listVapiCategories: () =>
    api.get<unknown>(ENDPOINTS.VAPI.CATEGORIES).then((res) => res.data),
  /** POST /api/v1/vapi/dictionaries */
  createVapiDictionary: (data: CreateDictionaryRequest) =>
    api.post<unknown>(ENDPOINTS.VAPI.DICTIONARIES, data).then((res) => res.data),
  /** GET /api/v1/vapi/dictionaries */
  listVapiDictionaries: () =>
    api.get<unknown>(ENDPOINTS.VAPI.DICTIONARIES).then((res) => res.data),
  /** GET /api/v1/vapi/dictionaries/{dictionary_id} */
  getVapiDictionary: (dictionaryId: string) =>
    api.get<unknown>(ENDPOINTS.VAPI.DICTIONARIES_BY_DICTIONARY_ID(dictionaryId)).then((res) => res.data),
  /** DELETE /api/v1/vapi/dictionaries/{dictionary_id} */
  deleteVapiDictionary: (dictionaryId: string) =>
    api.delete<unknown>(ENDPOINTS.VAPI.DICTIONARIES_BY_DICTIONARY_ID(dictionaryId)).then((res) => res.data),
  /** GET /api/v1/vapi/dictionaries/{dictionary_id}/link */
  getDictionaryLink: (dictionaryId: string) =>
    api.get<unknown>(ENDPOINTS.VAPI.DICTIONARIES_LINK(dictionaryId)).then((res) => res.data),
  /** POST /api/v1/vapi/dictionaries/{dictionary_id}/link */
  linkDictionaryToPrompt: (dictionaryId: string, data?: Body_link_dictionary_to_prompt_api_v1_vapi_dictionaries__dictionary_id__link_post) =>
    api.post<unknown>(ENDPOINTS.VAPI.DICTIONARIES_LINK(dictionaryId), data).then((res) => res.data),
  /** DELETE /api/v1/vapi/prompts/{prompt_template_id}/unlink */
  unlinkDictionaryFromPrompt: (promptTemplateId: string | number) =>
    api.delete<unknown>(ENDPOINTS.VAPI.PROMPTS_UNLINK(promptTemplateId)).then((res) => res.data),
  /** DELETE /api/v1/vapi/categories/{prompt_template_id}/unlink */
  unlinkDictionaryFromCategoryLegacy: (promptTemplateId: string | number) =>
    api.delete<unknown>(ENDPOINTS.VAPI.CATEGORIES_UNLINK(promptTemplateId)).then((res) => res.data),
  /** POST /api/v1/vapi/dictionaries/{dictionary_id}/add-rules */
  addDictionaryRules: (dictionaryId: string, data: Record<string, unknown>) =>
    api.post<unknown>(ENDPOINTS.VAPI.DICTIONARIES_ADD_RULES(dictionaryId), data).then((res) => res.data),
  /** POST /api/v1/vapi/dictionaries/{dictionary_id}/remove-rules */
  removeDictionaryRules: (dictionaryId: string, data: Record<string, unknown>) =>
    api.post<unknown>(ENDPOINTS.VAPI.DICTIONARIES_REMOVE_RULES(dictionaryId), data).then((res) => res.data),
  /** GET /api/v1/vapi/assistants */
  listVapiAssistants: () =>
    api.get<unknown>(ENDPOINTS.VAPI.ASSISTANTS).then((res) => res.data),
  /** PATCH /api/v1/vapi/assistants/{assistant_id} */
  updateAssistantDictionary: (assistantId: string, data: Record<string, unknown>) =>
    api.patch<unknown>(ENDPOINTS.VAPI.ASSISTANTS_BY_ASSISTANT_ID(assistantId), data).then((res) => res.data),
} as const;
