import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  DocumentsResponse,
  UploadFilesResponse,
  UploadMethodSelectionPayload,
  UploadMethodSelectionResponse,
  UploadUrlsPayload,
  UploadUrlsResponse,
  UploadUsedFor,
  UrlsResponse,
} from "@/lib/api/types/api.types";

export const documentsService = {
  /** POST /api/v1/upload-files */
  uploadFiles: (data: FormData) =>
    api.post<UploadFilesResponse>(ENDPOINTS.DOCUMENTS.UPLOAD_FILES, data).then((res) => res.data),
  /** POST /api/v1/upload-urls */
  uploadUrls: (data: UploadUrlsPayload) =>
    api.post<UploadUrlsResponse>(ENDPOINTS.DOCUMENTS.UPLOAD_URLS, data).then((res) => res.data),
  /** POST /api/v1/upload-images */
  uploadImages: (data: FormData) =>
    api.post<UploadFilesResponse>(ENDPOINTS.DOCUMENTS.UPLOAD_IMAGES, data).then((res) => res.data),
  /** PATCH /api/v1/upload-methods/{upload_method_uuid} */
  updateUploadMethodSelection: (uploadMethodUuid: string, data: UploadMethodSelectionPayload) =>
    api.patch<UploadMethodSelectionResponse>(ENDPOINTS.DOCUMENTS.BY_UPLOAD_METHOD_UUID(uploadMethodUuid), data).then((res) => res.data),
  /** GET /api/v1/{company_id}/documents */
  getCompanyDocuments: (companyId: string, params?: { page?: number; page_size?: number; used_for?: UploadUsedFor | null }) =>
    api.get<DocumentsResponse>(ENDPOINTS.DOCUMENTS.COMPANY_DOCUMENTS(companyId), { params }).then((res) => res.data),
  /** GET /api/v1/{company_id}/urls */
  getCompanyUrls: (companyId: string, params?: { page?: number; page_size?: number; used_for?: UploadUsedFor | null }) =>
    api.get<UrlsResponse>(ENDPOINTS.DOCUMENTS.COMPANY_URLS(companyId), { params }).then((res) => res.data),
  /** DELETE /api/v1/documents/{document_uuid} */
  deleteDocument: (documentUuid: string) =>
    api.delete<unknown>(ENDPOINTS.DOCUMENTS.BY_DOCUMENT_UUID(documentUuid)).then((res) => res.data),
} as const;
