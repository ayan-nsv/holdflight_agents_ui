import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  BillingUsageResponse,
} from "@/lib/api/types/api.types";

export const billingService = {
  /** GET /api/v1/billing/usage */
  getAllBillingUsage: () =>
    api.get<Array<BillingUsageResponse>>(ENDPOINTS.BILLING.USAGE).then((res) => res.data),
  /** GET /api/v1/billing/usage/{eco_id} */
  getBillingUsage: (ecoId: string) =>
    api.get<BillingUsageResponse>(ENDPOINTS.BILLING.USAGE_BY_ECO_ID(ecoId)).then((res) => res.data),
} as const;
