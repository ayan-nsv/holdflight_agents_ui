import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  AgentConfigCreate,
  AgentConfigResponse,
  AgentConfigUpdate,
} from "@/lib/api/types/api.types";

export const agentConfigService = {
  /** POST /api/v1/agent/config */
  createAgentConfig: (data: AgentConfigCreate) =>
    api.post<AgentConfigResponse>(ENDPOINTS.AGENT_CONFIG.CREATE, data).then((res) => res.data),
  /** GET /api/v1/agent/config/company/{company_id} */
  listAgentConfigs: (companyId: string) =>
    api.get<AgentConfigResponse>(ENDPOINTS.AGENT_CONFIG.COMPANY_BY_COMPANY_ID(companyId)).then((res) => res.data),
  /** DELETE /api/v1/agent/config/{config_uuid} */
  deleteAgentConfig: (configUuid: string) =>
    api.delete<AgentConfigResponse>(ENDPOINTS.AGENT_CONFIG.BY_CONFIG_UUID(configUuid)).then((res) => res.data),
  /** PUT /api/v1/agent/config/{config_uuid} */
  updateAgentConfig: (configUuid: string, data: AgentConfigUpdate) =>
    api.put<AgentConfigResponse>(ENDPOINTS.AGENT_CONFIG.BY_CONFIG_UUID(configUuid), data).then((res) => res.data),
} as const;
