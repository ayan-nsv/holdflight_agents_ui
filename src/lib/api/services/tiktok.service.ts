import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  TikTokPullUploadRequest,
} from "@/lib/api/types/api.types";

export const tiktokService = {
  /** GET /api/v1/auth/tiktok/login */
  tikTokLogin: () =>
    api.get<unknown>(ENDPOINTS.TIKTOK.LOGIN).then((res) => res.data),
  /** GET /api/v1/auth/tiktok/callback */
  tiktokCallback: (params: { code: string; state?: string; error?: string; company_id: string }) =>
    api.get<unknown>(ENDPOINTS.TIKTOK.CALLBACK, { params }).then((res) => res.data),
  /** POST /api/v1/tiktok/video_upload */
  postVideoUpload: (data: FormData, params: { company_id: string }) =>
    api.post<unknown>(ENDPOINTS.TIKTOK.VIDEO_UPLOAD, data, { params }).then((res) => res.data),
  /** POST /api/v1/tiktok/video_url/post */
  publishVideoFromUrl: (data: TikTokPullUploadRequest, params: { company_id: string }) =>
    api.post<unknown>(ENDPOINTS.TIKTOK.VIDEO_URL_POST, data, { params }).then((res) => res.data),
  /** POST /api/v1/tiktok/video_url/publish */
  publishVideo: (data: TikTokPullUploadRequest, params: { company_id: string }) =>
    api.post<unknown>(ENDPOINTS.TIKTOK.VIDEO_URL_PUBLISH, data, { params }).then((res) => res.data),
  /** PUT /api/v1/tiktok/logout */
  logoutTiktok: (params: { company_id: string }) =>
    api.put<unknown>(ENDPOINTS.TIKTOK.LOGOUT, undefined, { params }).then((res) => res.data),
  /** GET /api/v1/tiktok/account */
  getTiktokAccount: (params: { company_id: string }) =>
    api.get<unknown>(ENDPOINTS.TIKTOK.ACCOUNT, { params }).then((res) => res.data),
  /** POST /api/v1/tiktok/generate_video */
  generateTiktokVideo: (data: unknown) =>
    api.post<unknown>(ENDPOINTS.TIKTOK.GENERATE_VIDEO, data).then((res) => res.data),
  /** GET /api/v1/tiktok/posts */
  getTiktokPosts: (params: { company_id: string }) =>
    api.get<unknown>(ENDPOINTS.TIKTOK.POSTS, { params }).then((res) => res.data),
} as const;
