import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  NewsletterRequest,
  NewsletterSaveRequest,
} from "@/lib/api/types/api.types";

export const newslettersService = {
  /** POST /api/v1/newsletter/{company_id}/generate */
  createNewsletter: (companyId: string, data: NewsletterRequest) =>
    api.post<unknown>(ENDPOINTS.NEWSLETTERS.GENERATE(companyId), data).then((res) => res.data),
  /** POST /api/v1/newsletter/{company_id}/save */
  saveNewsletter: (companyId: string, data: NewsletterSaveRequest) =>
    api.post<unknown>(ENDPOINTS.NEWSLETTERS.SAVE(companyId), data).then((res) => res.data),
  /** GET /api/v1/newsletters/{company_id} */
  getNewslettersByCompanyId: (companyId: string) =>
    api.get<unknown>(ENDPOINTS.NEWSLETTERS.BY_COMPANY_ID(companyId)).then((res) => res.data),
  /** GET /api/v1/newsletters/{company_id}/{newsletter_id} */
  getNewsletterById: (companyId: string, newsletterId: string) =>
    api.get<unknown>(ENDPOINTS.NEWSLETTERS.BY_NEWSLETTER_ID(companyId, newsletterId)).then((res) => res.data),
  /** DELETE /api/v1/newsletters/{company_id}/{newsletter_id} */
  deleteNewsletter: (companyId: string, newsletterId: string) =>
    api.delete<unknown>(ENDPOINTS.NEWSLETTERS.BY_NEWSLETTER_ID(companyId, newsletterId)).then((res) => res.data),
  /** PUT /api/v1/newsletters/{company_id}/{newsletter_id}/schedule */
  updateNewsletter: (companyId: string, newsletterId: string, data: NewsletterSaveRequest) =>
    api.put<unknown>(ENDPOINTS.NEWSLETTERS.SCHEDULE(companyId, newsletterId), data).then((res) => res.data),
} as const;
