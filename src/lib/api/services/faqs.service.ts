import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  FAQDeletePayload,
  FAQDetailResponse,
  FAQListResponse,
  FAQUpdatePayload,
  FAQUploadPayload,
  FAQUploadResponse,
} from "@/lib/api/types/api.types";

export const faqsService = {
  /** POST /api/v1/upload-faq */
  uploadFaq: (data: FAQUploadPayload) =>
    api.post<FAQUploadResponse>(ENDPOINTS.FAQS.UPLOAD, data).then((res) => res.data),
  /** GET /api/v1/{company_id}/faqs */
  listFaqs: (companyId: string, params?: { category?: string | null; language?: string | null; page?: number; page_size?: number }) =>
    api.get<FAQListResponse>(ENDPOINTS.FAQS.COMPANY_FAQS(companyId), { params }).then((res) => res.data),
  /** GET /api/v1/faqs/{faq_uuid} */
  getFaq: (faqUuid: string) =>
    api.get<FAQDetailResponse>(ENDPOINTS.FAQS.BY_FAQ_UUID(faqUuid)).then((res) => res.data),
  /** PUT /api/v1/faqs/{faq_uuid} */
  updateFaq: (faqUuid: string, data: FAQUpdatePayload) =>
    api.put<FAQDetailResponse>(ENDPOINTS.FAQS.BY_FAQ_UUID(faqUuid), data).then((res) => res.data),
  /** DELETE /api/v1/faqs/{faq_uuid} */
  deleteFaq: (faqUuid: string, data: FAQDeletePayload) =>
    api.delete<FAQDetailResponse>(ENDPOINTS.FAQS.BY_FAQ_UUID(faqUuid), { data }).then((res) => res.data),
} as const;
