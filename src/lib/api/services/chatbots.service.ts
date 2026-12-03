import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  ChatBotCreate,
  ChatBotListResponse,
  ChatBotResponse,
  ChatBotSettingsResponse,
  ChatBotUpdate,
  ChatbotConversationCloseResponse,
  ChatbotConversationResponse,
  ChatbotConversationStartRequest,
  ChatbotLeadFieldListResponse,
  ChatbotLeadFieldResponse,
  ChatbotLeadFieldUpdate,
  ChatbotLeadFieldsBulkAddRequest,
  ChatbotTextChatRequest,
  ChatbotTextChatResponse,
} from "@/lib/api/types/api.types";

export const chatbotsService = {
  /** POST /api/v1/chatbots */
  createChatbot: (data: ChatBotCreate) =>
    api.post<ChatBotResponse>(ENDPOINTS.CHATBOTS.CREATE, data).then((res) => res.data),
  /** GET /api/v1/chatbots/{company_id}/chatbots */
  listCompanyChatbots: (companyId: string) =>
    api.get<ChatBotListResponse>(ENDPOINTS.CHATBOTS.COMPANY_CHATBOTS(companyId)).then((res) => res.data),
  /** GET /api/v1/chatbots/{chatbot_id}/settings */
  getChatbotSettings: (chatbotId: string) =>
    api.get<ChatBotSettingsResponse>(ENDPOINTS.CHATBOTS.SETTINGS(chatbotId)).then((res) => res.data),
  /** POST /api/v1/chatbots/{chatbot_id}/lead-fields */
  addChatbotLeadFields: (chatbotId: string, data: ChatbotLeadFieldsBulkAddRequest) =>
    api.post<ChatbotLeadFieldListResponse>(ENDPOINTS.CHATBOTS.LEAD_FIELDS(chatbotId), data).then((res) => res.data),
  /** PATCH /api/v1/chatbots/lead-fields/{field_id} */
  updateChatbotLeadField: (fieldId: string, data: ChatbotLeadFieldUpdate) =>
    api.patch<ChatbotLeadFieldResponse>(ENDPOINTS.CHATBOTS.LEAD_FIELDS_BY_FIELD_ID(fieldId), data).then((res) => res.data),
  /** DELETE /api/v1/chatbots/lead-fields/{field_id} */
  deleteChatbotLeadField: (fieldId: string) =>
    api.delete<ChatbotLeadFieldResponse>(ENDPOINTS.CHATBOTS.LEAD_FIELDS_BY_FIELD_ID(fieldId)).then((res) => res.data),
  /** PATCH /api/v1/chatbots/{chatbot_id} */
  updateChatbot: (chatbotId: string, data: ChatBotUpdate) =>
    api.patch<ChatBotResponse>(ENDPOINTS.CHATBOTS.BY_CHATBOT_ID(chatbotId), data).then((res) => res.data),
  /** DELETE /api/v1/chatbots/{chatbot_id} */
  deleteChatbot: (chatbotId: string) =>
    api.delete<ChatBotResponse>(ENDPOINTS.CHATBOTS.BY_CHATBOT_ID(chatbotId)).then((res) => res.data),
  /** POST /api/v1/chatbots/{chatbot_id}/conversation */
  startChatbotConversation: (chatbotId: string, data: ChatbotConversationStartRequest) =>
    api.post<ChatbotConversationResponse>(ENDPOINTS.CHATBOTS.CONVERSATION(chatbotId), data).then((res) => res.data),
  /** POST /api/v1/chatbots/conversations/{conversation_id}/chat */
  textChat: (conversationId: string, data: ChatbotTextChatRequest) =>
    api.post<ChatbotTextChatResponse>(ENDPOINTS.CHATBOTS.CONVERSATIONS_CHAT(conversationId), data).then((res) => res.data),
  /** POST /api/v1/chatbots/conversations/{conversation_id}/close */
  closeChatbotConversation: (conversationId: string) =>
    api.post<ChatbotConversationCloseResponse>(ENDPOINTS.CHATBOTS.CONVERSATIONS_CLOSE(conversationId)).then((res) => res.data),
} as const;
