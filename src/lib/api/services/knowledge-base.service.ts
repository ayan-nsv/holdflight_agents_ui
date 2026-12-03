import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  AgentKnowledgeToolResponse,
  KnowledgeBaseFileDelete,
  KnowledgeBaseFileResponse,
  KnowledgeBaseFileToggle,
  SyncToolRequest,
} from "@/lib/api/types/api.types";

export const knowledgeBaseService = {
  /** POST /api/v1/kb/upload */
  uploadFiles: (data: FormData) =>
    api.post<Array<KnowledgeBaseFileResponse>>(ENDPOINTS.KNOWLEDGE_BASE.UPLOAD, data).then((res) => res.data),
  /** PATCH /api/v1/kb/toggle */
  toggleFile: (data: KnowledgeBaseFileToggle) =>
    api.patch<KnowledgeBaseFileResponse>(ENDPOINTS.KNOWLEDGE_BASE.TOGGLE, data).then((res) => res.data),
  /** GET /api/v1/kb/{assistant_id} */
  getFilesByAssistant: (assistantId: string) =>
    api.get<Array<KnowledgeBaseFileResponse>>(ENDPOINTS.KNOWLEDGE_BASE.BY_ASSISTANT_ID(assistantId)).then((res) => res.data),
  /** DELETE /api/v1/kb */
  deleteFile: (data: KnowledgeBaseFileDelete) =>
    api.delete<void>(ENDPOINTS.KNOWLEDGE_BASE.DELETE, { data }).then((res) => res.data),
  /** PATCH /api/v1/kb/tool */
  syncVapiTool: (data: SyncToolRequest) =>
    api.patch<AgentKnowledgeToolResponse>(ENDPOINTS.KNOWLEDGE_BASE.TOOL, data).then((res) => res.data),
} as const;
