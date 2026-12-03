import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  Body_refresh_token_api_v1_auth_instagram_refresh_post,
  PostRequest,
} from "@/lib/api/types/api.types";

export const instagramService = {
  /** GET /api/v1/auth/instagram/login */
  instagramLogin: (params: { company_id: string }) =>
    api.get<unknown>(ENDPOINTS.INSTAGRAM.LOGIN, { params }).then((res) => res.data),
  /** GET /api/v1/auth/instagram/callback */
  instagramCallback: (params: { code?: string | null; error?: string | null; state?: string | null; company_id: string }) =>
    api.get<unknown>(ENDPOINTS.INSTAGRAM.CALLBACK, { params }).then((res) => res.data),
  /** GET /api/v1/auth/instagram/verify */
  verifyToken: (params: { user_id: string; access_token: string }) =>
    api.get<unknown>(ENDPOINTS.INSTAGRAM.VERIFY, { params }).then((res) => res.data),
  /** DELETE /api/v1/auth/instagram/logout */
  instagramLogout: (params: { company_id: string }) =>
    api.delete<unknown>(ENDPOINTS.INSTAGRAM.LOGOUT, { params }).then((res) => res.data),
  /** POST /api/v1/auth/instagram/post */
  instagramPost: (data: PostRequest) =>
    api.post<unknown>(ENDPOINTS.INSTAGRAM.POST, data).then((res) => res.data),
  /** GET /api/v1/auth/instagram/posts */
  listInstagramPosts: (params: { company_id: string }) =>
    api.get<unknown>(ENDPOINTS.INSTAGRAM.POSTS, { params }).then((res) => res.data),
  /** POST /api/v1/auth/instagram/refresh */
  refreshToken: (data: Body_refresh_token_api_v1_auth_instagram_refresh_post) =>
    api.post<unknown>(ENDPOINTS.INSTAGRAM.REFRESH, data).then((res) => res.data),
  /** GET /api/v1/auth/instagram/account */
  getInstagramAccount: (params: { company_id: string }) =>
    api.get<unknown>(ENDPOINTS.INSTAGRAM.ACCOUNT, { params }).then((res) => res.data),
  /** POST /api/v1/auth/instagram/account/select */
  selectInstagramAccount: (params: { company_id: string; account_id: string }) =>
    api.post<unknown>(ENDPOINTS.INSTAGRAM.ACCOUNT_SELECT, undefined, { params }).then((res) => res.data),
} as const;
