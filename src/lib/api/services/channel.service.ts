import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  ChannelConfigRequest,
  ChannelConfigResponse,
} from "@/lib/api/types/api.types";

export const channelService = {
  /** POST /api/v1/channel/{company_id}/config */
  configureChannel: (companyId: string, data: ChannelConfigRequest) =>
    api.post<ChannelConfigRequest>(ENDPOINTS.CHANNEL.CONFIG(companyId), data).then((res) => res.data),
  /** GET /api/v1/channel/{company_id}/config */
  getChannelConfig: (companyId: string) =>
    api.get<ChannelConfigResponse>(ENDPOINTS.CHANNEL.CONFIG(companyId)).then((res) => res.data),
  /** PUT /api/v1/channel/{company_id}/config */
  updateChannelConfig: (companyId: string, data: ChannelConfigRequest) =>
    api.put<ChannelConfigRequest>(ENDPOINTS.CHANNEL.CONFIG(companyId), data).then((res) => res.data),
} as const;
