import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  PostCreateRequest,
} from "@/lib/api/types/api.types";

export const linkedinService = {
  /** POST /api/v1/linkedin/connect/start */
  connectStart: () =>
    api.post<unknown>(ENDPOINTS.LINKEDIN.CONNECT_START).then((res) => res.data),
  /** POST /api/v1/linkedin/connect/callback */
  connectCallback: (params: { code: string; company_id: string }) =>
    api.post<unknown>(ENDPOINTS.LINKEDIN.CONNECT_CALLBACK, undefined, { params }).then((res) => res.data),
  /** GET /api/v1/linkedin/callback */
  linkedinCallbackFromBrowser: (params: { code: string; state?: string; company_id?: string }) =>
    api.get<unknown>(ENDPOINTS.LINKEDIN.CALLBACK, { params }).then((res) => res.data),
  /** GET /api/v1/linkedin/accounts */
  listAccounts: (params: { company_id: string }) =>
    api.get<unknown>(ENDPOINTS.LINKEDIN.ACCOUNTS, { params }).then((res) => res.data),
  /** DELETE /api/v1/linkedin/logout */
  logoutLinkedin: (params: { company_id: string }) =>
    api.delete<unknown>(ENDPOINTS.LINKEDIN.LOGOUT, { params }).then((res) => res.data),
  /** POST /api/v1/linkedin/posts */
  createPost: (data: PostCreateRequest) =>
    api.post<unknown>(ENDPOINTS.LINKEDIN.POSTS, data).then((res) => res.data),
  /** GET /api/v1/linkedin/posts/{post_id} */
  getPost: (postId: string, params: { company_id: string }) =>
    api.get<unknown>(ENDPOINTS.LINKEDIN.POSTS_BY_POST_ID(postId), { params }).then((res) => res.data),
  /** GET /api/v1/linkedin/all-posts */
  listPosts: (params: { company_id: string }) =>
    api.get<unknown>(ENDPOINTS.LINKEDIN.ALL_POSTS, { params }).then((res) => res.data),
  /** POST /api/v1/linkedin/account/select */
  selectPage: (params: { page_id: string; company_id: string }) =>
    api.post<unknown>(ENDPOINTS.LINKEDIN.ACCOUNT_SELECT, undefined, { params }).then((res) => res.data),
  /** GET /api/v1/linkedin/connected-page */
  getConnectedPage: (params: { company_id: string }) =>
    api.get<unknown>(ENDPOINTS.LINKEDIN.CONNECTED_PAGE, { params }).then((res) => res.data),
} as const;
