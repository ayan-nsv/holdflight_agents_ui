import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  AgentByCompanyResponse,
  AgentCreate,
  AgentResponse,
  AgentToggleCallsRequest,
  AgentToolUpdateRequest,
  AgentUpdate,
} from "@/lib/api/types/api.types";

export const agentsService = {
  /** POST /api/v1/agents/ */
  createAgent: (data: AgentCreate) =>
    api.post<AgentResponse>(ENDPOINTS.AGENTS.CREATE, data).then((res) => res.data),
  /** GET /api/v1/agents/{agent_id} */
  readAgent: (agentId: string) =>
    api.get<AgentResponse>(ENDPOINTS.AGENTS.BY_AGENT_ID(agentId)).then((res) => res.data),
  /** PATCH /api/v1/agents/{agent_id} */
  patchAgent: (agentId: string, data: AgentUpdate) =>
    api.patch<AgentResponse>(ENDPOINTS.AGENTS.BY_AGENT_ID(agentId), data).then((res) => res.data),
  /** DELETE /api/v1/agents/{agent_id} */
  deleteAgent: (agentId: string) =>
    api.delete<void>(ENDPOINTS.AGENTS.BY_AGENT_ID(agentId)).then((res) => res.data),
  /** GET /api/v1/agents/company/{company_id} */
  readAgentByCompany: (companyId: string) =>
    api.get<AgentByCompanyResponse>(ENDPOINTS.AGENTS.COMPANY_BY_COMPANY_ID(companyId)).then((res) => res.data),
  /** PATCH /api/v1/agents/{agent_id}/tools */
  updateAgentTools: (agentId: string, data: AgentToolUpdateRequest) =>
    api.patch<AgentResponse>(ENDPOINTS.AGENTS.TOOLS(agentId), data).then((res) => res.data),
  /** POST /api/v1/agents/company/{company_id}/generate-description */
  generateCompanyDescription: (companyId: string) =>
    api.post<unknown>(ENDPOINTS.AGENTS.COMPANY_GENERATE_DESCRIPTION(companyId)).then((res) => res.data),
  /** PATCH /api/v1/agents/company/{company_id}/toggle-calls */
  toggleAgentCalls: (companyId: string, data: AgentToggleCallsRequest) =>
    api.patch<unknown>(ENDPOINTS.AGENTS.COMPANY_TOGGLE_CALLS(companyId), data).then((res) => res.data),
  /** GET /api/v1/agents/company/{company_id}/call-status */
  getAgentCallStatus: (companyId: string) =>
    api.get<unknown>(ENDPOINTS.AGENTS.COMPANY_CALL_STATUS(companyId)).then((res) => res.data),
} as const;
