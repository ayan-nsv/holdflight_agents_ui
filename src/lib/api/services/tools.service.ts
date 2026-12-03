import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  ToolCatalogResponse,
} from "@/lib/api/types/api.types";

export const toolsService = {
  /** GET /api/v1/tools/catalog */
  getToolCatalog: () =>
    api.get<ToolCatalogResponse>(ENDPOINTS.TOOLS.CATALOG).then((res) => res.data),
} as const;
