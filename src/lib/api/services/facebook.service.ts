import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  DeletePostRequest,
  EditPostRequest,
  PublishPostRequest,
  SelectPageRequest,
} from "@/lib/api/types/api.types";

export const facebookService = {
  /** GET /api/v1/facebook/auth_url/facebook_instagram */
  getAuthUrlFacebookInstagram: (params: { company_id: string }) =>
    api.get<unknown>(ENDPOINTS.FACEBOOK.AUTH_URL_FACEBOOK_INSTAGRAM, { params }).then((res) => res.data),
  /** GET /api/v1/facebook/auth_url/facebook_only */
  getAuthUrlFacebookOnly: (params: { company_id: string }) =>
    api.get<unknown>(ENDPOINTS.FACEBOOK.AUTH_URL_FACEBOOK_ONLY, { params }).then((res) => res.data),
  /** GET /api/v1/facebook/auth_url */
  getAuthUrl: (params: { company_id: string }) =>
    api.get<unknown>(ENDPOINTS.FACEBOOK.AUTH_URL, { params }).then((res) => res.data),
  /** GET /api/v1/facebook/callback */
  facebookCallback: (params: { code: string; state: string; facebook_only?: boolean; company_id: string }) =>
    api.get<unknown>(ENDPOINTS.FACEBOOK.CALLBACK, { params }).then((res) => res.data),
  /** POST /api/v1/facebook/select_page */
  selectPage: (data: SelectPageRequest) =>
    api.post<unknown>(ENDPOINTS.FACEBOOK.SELECT_PAGE, data).then((res) => res.data),
  /** POST /api/v1/facebook/publish */
  publishPost: (data: PublishPostRequest) =>
    api.post<unknown>(ENDPOINTS.FACEBOOK.PUBLISH, data).then((res) => res.data),
  /** GET /api/v1/facebook/posts_published */
  getPublishedPosts: (params: { company_id: string }) =>
    api.get<unknown>(ENDPOINTS.FACEBOOK.POSTS_PUBLISHED, { params }).then((res) => res.data),
  /** DELETE /api/v1/facebook/delete_post */
  deleteFacebookPost: (data: DeletePostRequest) =>
    api.delete<unknown>(ENDPOINTS.FACEBOOK.DELETE_POST, { data }).then((res) => res.data),
  /** PUT /api/v1/facebook/edit_post */
  editFacebookPost: (data: EditPostRequest) =>
    api.put<unknown>(ENDPOINTS.FACEBOOK.EDIT_POST, data).then((res) => res.data),
  /** DELETE /api/v1/facebook/logout */
  facebookLogout: (params: { company_id: string }) =>
    api.delete<unknown>(ENDPOINTS.FACEBOOK.LOGOUT, { params }).then((res) => res.data),
  /** GET /api/v1/facebook/pages/{page_id}/posts */
  listPagePosts: (pageId: string, params: { company_id: string }) =>
    api.get<unknown>(ENDPOINTS.FACEBOOK.PAGES_POSTS(pageId), { params }).then((res) => res.data),
  /** POST /api/v1/facebook/data-deletion */
  facebookDataDeletion: (data: unknown) =>
    api.post<unknown>(ENDPOINTS.FACEBOOK.DATA_DELETION, data).then((res) => res.data),
  /** POST /api/v1/facebook/deauthorize */
  facebookDeauthorize: (data: unknown) =>
    api.post<unknown>(ENDPOINTS.FACEBOOK.DEAUTHORIZE, data).then((res) => res.data),
  /** GET /api/v1/facebook/data-deletion-status */
  dataDeletionStatus: (params?: { code?: string | null }) =>
    api.get<unknown>(ENDPOINTS.FACEBOOK.DATA_DELETION_STATUS, { params }).then((res) => res.data),
  /** GET /api/v1/facebook/facebook/account */
  getFacebookAccount: (params: { company_id: string }) =>
    api.get<unknown>(ENDPOINTS.FACEBOOK.FACEBOOK_ACCOUNT, { params }).then((res) => res.data),
} as const;
