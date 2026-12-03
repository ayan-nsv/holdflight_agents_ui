import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  PostSendRequest,
  WhatsAppNumberBody,
  products__market_planner__social_media__meta__whatsapp__schemas__whatsapp_schema__ThemeSendRequest,
} from "@/lib/api/types/api.types";

export const whatsappService = {
  /** GET /api/v1/whatsapp/check-twilio */
  checkTwilio: () =>
    api.get<unknown>(ENDPOINTS.WHATSAPP.CHECK_TWILIO).then((res) => res.data),
  /** GET /api/v1/whatsapp/test/{phone_number} */
  testWhatsapp: (phoneNumber: string) =>
    api.get<unknown>(ENDPOINTS.WHATSAPP.TEST_BY_PHONE_NUMBER(phoneNumber)).then((res) => res.data),
  /** GET /api/v1/whatsapp/company/{company_id} */
  getWhatsappNumber: (companyId: string) =>
    api.get<unknown>(ENDPOINTS.WHATSAPP.COMPANY_BY_COMPANY_ID(companyId)).then((res) => res.data),
  /** PUT /api/v1/whatsapp/company/{company_id} */
  updateWhatsappNumber: (companyId: string, data: WhatsAppNumberBody) =>
    api.put<unknown>(ENDPOINTS.WHATSAPP.COMPANY_BY_COMPANY_ID(companyId), data).then((res) => res.data),
  /** DELETE /api/v1/whatsapp/company/{company_id}/logout */
  logoutCompany: (companyId: string) =>
    api.delete<unknown>(ENDPOINTS.WHATSAPP.COMPANY_LOGOUT(companyId)).then((res) => res.data),
  /** GET /api/v1/whatsapp/themes/{theme_id}/status */
  getThemeStatus: (themeId: string, params?: { company_id?: string | null }) =>
    api.get<unknown>(ENDPOINTS.WHATSAPP.THEMES_STATUS(themeId), { params }).then((res) => res.data),
  /** GET /api/v1/whatsapp/posts/{post_id}/status */
  getPostStatus: (postId: string, params?: { company_id?: string | null }) =>
    api.get<unknown>(ENDPOINTS.WHATSAPP.POSTS_STATUS(postId), { params }).then((res) => res.data),
  /** GET /api/v1/whatsapp/company/{company_id}/themes */
  getCompanyThemes: (companyId: string, params?: { status?: string | null }) =>
    api.get<unknown>(ENDPOINTS.WHATSAPP.COMPANY_THEMES(companyId), { params }).then((res) => res.data),
  /** GET /api/v1/whatsapp/company/{company_id}/posts */
  getCompanyPosts: (companyId: string, params?: { status?: string | null }) =>
    api.get<unknown>(ENDPOINTS.WHATSAPP.COMPANY_POSTS(companyId), { params }).then((res) => res.data),
  /** POST /api/v1/whatsapp/posts/send/{post_id} */
  sendPost: (postId: string, data: PostSendRequest) =>
    api.post<unknown>(ENDPOINTS.WHATSAPP.POSTS_SEND_BY_POST_ID(postId), data).then((res) => res.data),
  /** POST /api/v1/whatsapp/themes/send/{theme_id} */
  sendTheme: (themeId: string, data: products__market_planner__social_media__meta__whatsapp__schemas__whatsapp_schema__ThemeSendRequest) =>
    api.post<unknown>(ENDPOINTS.WHATSAPP.THEMES_SEND_BY_THEME_ID(themeId), data).then((res) => res.data),
  /** GET /api/v1/whatsapp/match-replies */
  matchReplies: (params?: { user_number?: string | null; company_id?: string | null; window_minutes?: number; limit?: number }) =>
    api.get<unknown>(ENDPOINTS.WHATSAPP.MATCH_REPLIES, { params }).then((res) => res.data),
  /** GET /api/v1/whatsapp/match-replies-batch */
  matchRepliesBatch: (params?: { company_ids?: string | null; window_minutes?: number; limit?: number }) =>
    api.get<unknown>(ENDPOINTS.WHATSAPP.MATCH_REPLIES_BATCH, { params }).then((res) => res.data),
  /** GET /api/v1/whatsapp/match-replies-global */
  matchRepliesGlobal: (params?: { window_minutes?: number; limit?: number }) =>
    api.get<unknown>(ENDPOINTS.WHATSAPP.MATCH_REPLIES_GLOBAL, { params }).then((res) => res.data),
  /** POST /api/v1/whatsapp/send-reminders */
  sendReminders: (params?: { hours?: number; company_id?: string | null }) =>
    api.post<unknown>(ENDPOINTS.WHATSAPP.SEND_REMINDERS, undefined, { params }).then((res) => res.data),
} as const;
