import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  BotLinkResponse,
  CompanyChatsResponse,
  LogoutResponse,
  PostStatusResponse,
  RegisterCompanyRequest,
  RegisterCompanyResponse,
  RejectedPostsResponse,
  SendPostByCompanyRequest,
  SendPostByCompanyResponse,
  ThemeSelectionStatusResponse,
  ThemeSendResponse,
  products__market_planner__social_media__telegram__schema__telegram_schema__ThemeSendRequest,
} from "@/lib/api/types/api.types";

export const telegramService = {
  /** GET /api/v1/telegram/companies */
  listCompaniesWithChats: () =>
    api.get<unknown>(ENDPOINTS.TELEGRAM.COMPANIES).then((res) => res.data),
  /** POST /api/v1/telegram/register-company */
  registerCompany: (data: RegisterCompanyRequest) =>
    api.post<RegisterCompanyResponse>(ENDPOINTS.TELEGRAM.REGISTER_COMPANY, data).then((res) => res.data),
  /** POST /api/v1/telegram/post-send */
  sendPostByCompany: (data: SendPostByCompanyRequest) =>
    api.post<SendPostByCompanyResponse>(ENDPOINTS.TELEGRAM.POST_SEND, data).then((res) => res.data),
  /** GET /api/v1/telegram/post-status */
  getPostStatus: (params: { company_id: string; post_id: string }) =>
    api.get<PostStatusResponse>(ENDPOINTS.TELEGRAM.POST_STATUS, { params }).then((res) => res.data),
  /** GET /api/v1/telegram/bot-link/{company_id} */
  getBotLinkGet: (companyId: string) =>
    api.get<BotLinkResponse>(ENDPOINTS.TELEGRAM.BOT_LINK_BY_COMPANY_ID(companyId)).then((res) => res.data),
  /** GET /api/v1/telegram/company/{company_id}/chats */
  getCompanyChats: (companyId: string) =>
    api.get<CompanyChatsResponse>(ENDPOINTS.TELEGRAM.COMPANY_CHATS(companyId)).then((res) => res.data),
  /** GET /api/v1/telegram/company/{company_id}/rejected-posts */
  getRejectedPosts: (companyId: string, params?: { chat_id?: string | null }) =>
    api.get<RejectedPostsResponse>(ENDPOINTS.TELEGRAM.COMPANY_REJECTED_POSTS(companyId), { params }).then((res) => res.data),
  /** DELETE /api/v1/telegram/{company_id}/chatid/{chat_id} */
  logoutChat: (companyId: string, chatId: string) =>
    api.delete<LogoutResponse>(ENDPOINTS.TELEGRAM.CHAT_BY_CHAT_ID(companyId, chatId)).then((res) => res.data),
  /** POST /api/v1/telegram/themesend */
  sendThemeSelection: (data: products__market_planner__social_media__telegram__schema__telegram_schema__ThemeSendRequest) =>
    api.post<ThemeSendResponse>(ENDPOINTS.TELEGRAM.THEMESEND, data).then((res) => res.data),
  /** GET /api/v1/telegram/theme-selection-status */
  getThemeSelectionStatus: (params: { company_id: string; theme_id: string }) =>
    api.get<ThemeSelectionStatusResponse>(ENDPOINTS.TELEGRAM.THEME_SELECTION_STATUS, { params }).then((res) => res.data),
  /** POST /api/v1/telegram/webhook */
  telegramWebhook: () =>
    api.post<unknown>(ENDPOINTS.TELEGRAM.WEBHOOK).then((res) => res.data),
  /** POST /api/v1/telegram/set-webhook */
  setWebhook: () =>
    api.post<unknown>(ENDPOINTS.TELEGRAM.SET_WEBHOOK).then((res) => res.data),
  /** GET /api/v1/telegram/get-webhook-info */
  getWebhookInfo: () =>
    api.get<unknown>(ENDPOINTS.TELEGRAM.GET_WEBHOOK_INFO).then((res) => res.data),
} as const;
