import { PRODUCTS } from "@/components/settings/settingsData";

export const ENDPOINTS = {
  COMPANY: {
    LIST: "/api/v1/company", // GET, POST
    FEATURE: "/api/v1/company/feature", // PUT
    COMPANY_FEATURE_BY_COMPANY_ID: (companyId: string) => `/api/v1/company/feature/company/${companyId}`, // GET
    BY_COMPANY_ID: (companyId: string) => `/api/v1/company/${companyId}`, // PATCH, GET, PUT, DELETE
    NOTIFICATION_EMAILS: "/api/v1/company/notification-emails", // POST
    COMPANIES_IN_BATCH: "/api/v1/companies/batch" // POST
  },
  COMPANY_CONFIG: {
    CREATE: "/api/v1/company/config", // POST
    COMPANY_BY_COMPANY_ID: (companyId: string) => `/api/v1/company/config/company/${companyId}`, // GET
    BY_CONFIG_UUID: (configUuid: string) => `/api/v1/company/config/${configUuid}`, // DELETE, PUT
    NOTIFICATION: "/api/v1/company/config/notification", // POST
    NOTIFICATION_BY_COMPANY_ID: (companyId: string) => `/api/v1/company/config/notification/${companyId}`, // GET
  },
  USERS: {
    LIST: "/api/v1/users", // GET, POST, PUT
    BY_USER_UUID: (userUuid: string) => `/api/v1/users/${userUuid}`, // GET
    ROLE: "/api/v1/users/role", // POST
    COMPANY_ROLE: "/api/v1/users/company-role", // PATCH
    COMPANIES: "/api/v1/users/companies", // POST
    COMPANIES_ADD: "/api/v1/users/companies/add", // POST
    COMPANIES_REMOVE: "/api/v1/users/companies/remove", // DELETE
    SIGNUP_REQUEST: "/api/v1/user/signup/request", // POST
  },
  COMPANIES: {
    USERS: "/api/v1/companies/users", // GET
  },
  ADMIN: {
    PENDING_USERS: "/api/v1/admin/pending-users", // GET
    PENDING_USERS_APPROVE: "/api/v1/admin/pending-users/approve", // POST
    PENDING_USERS_REJECT: "/api/v1/admin/pending-users/reject", // DELETE
    PENDING_ONBOARDING: "/api/v1/admin/pending-onboarding", // GET
    PENDING_ONBOARDING_APPROVE: "/api/v1/admin/pending-onboarding/approve", // POST
    CONCURRENCY_ALERT_RECIPIENTS: "/api/v1/admin/concurrency-alert-recipients", // GET, POST, DELETE
    OUTBOUND_CALL: "/api/v1/admin/outbound-call", // POST
    STATUS_EMAILS: "/api/v1/admin/status-emails", // GET
    COMPANY_USAGE_WARNING_CHECK: (ecoId: string) => `/api/v1/admin/company/${ecoId}/usage-warning/check`, // POST
  },
  BILLING: {
    USAGE: "/api/v1/billing/usage", // GET
    USAGE_BY_ECO_ID: (ecoId: string) => `/api/v1/billing/usage/${ecoId}`, // GET
  },
  PRODUCTS: {
    LIST: "/api/v1/products", // GET
    BY_PRODUCT_NAME: (productName: string) => `/api/v1/products/${productName}`, // PUT
  },
  PLANNERS: {
    LINKEDIN: (companyId: string) => `/api/v1/planners/${companyId}/linkedin`, // POST
    FACEBOOK: (companyId: string) => `/api/v1/planners/${companyId}/facebook`, // POST
    INSTAGRAM: (companyId: string) => `/api/v1/planners/${companyId}/instagram`, // POST
    CAPTION_REGENERATE: "/api/v1/planners/caption/regenerate", // POST
  },
  THEMES: {
    BY_COMPANY_AND_MONTH: (companyId: string, monthId: string | number) => `/api/v1/themes/${companyId}/${monthId}`, // GET
    REGENERATE: (companyId: string, monthId: string | number) => `/api/v1/themes/${companyId}/${monthId}/regenerate`, // POST
    GENERATE_ALL: (companyId: string) => `/api/v1/themes/${companyId}/generate-all`, // POST
    BY_COMPANY_ID: (companyId: string) => `/api/v1/themes/${companyId}`, // GET
  },
  CONTENT: {
    GENERATE_INSTAGRAM: (companyId: string) => `/api/v1/content/${companyId}/generate/instagram`, // POST
    GENERATE_FACEBOOK: (companyId: string) => `/api/v1/content/${companyId}/generate/facebook`, // POST
    GENERATE_LINKEDIN: (companyId: string) => `/api/v1/content/${companyId}/generate/linkedin`, // POST
    REGENERATE_IMAGE: (companyId: string) => `/api/v1/content/${companyId}/regenerate/image`, // POST
    EDIT_IMAGE: (companyId: string) => `/api/v1/content/${companyId}/edit/image`, // POST
    INSTAGRAM_POST_BY_POST_ID: (companyId: string, postId: string) => `/api/v1/content/${companyId}/instagram/post/${postId}`, // GET
    FACEBOOK_POST_BY_POST_ID: (companyId: string, postId: string) => `/api/v1/content/${companyId}/facebook/post/${postId}`, // GET
    LINKEDIN_POST_BY_POST_ID: (companyId: string, postId: string) => `/api/v1/content/${companyId}/linkedin/post/${postId}`, // GET
    VARIATION_BY_THEME_INDEX: (companyId: string, themeIndex: string | number) => `/api/v1/content/${companyId}/variation/${themeIndex}`, // GET
    INSTAGRAM_POSTS: (companyId: string) => `/api/v1/content/${companyId}/instagram/posts`, // GET
    FACEBOOK_POSTS: (companyId: string) => `/api/v1/content/${companyId}/facebook/posts`, // GET
    LINKEDIN_POSTS: (companyId: string) => `/api/v1/content/${companyId}/linkedin/posts`, // GET
    SCHEDULE_CREATE: (companyId: string) => `/api/v1/content/${companyId}/schedule/create`, // POST
    INSTAGRAM_SAVE: (companyId: string) => `/api/v1/content/${companyId}/instagram/save`, // POST
    FACEBOOK_SAVE: (companyId: string) => `/api/v1/content/${companyId}/facebook/save`, // POST
    LINKEDIN_SAVE: (companyId: string) => `/api/v1/content/${companyId}/linkedin/save`, // POST
    INSTAGRAM_POSTS_BY_POST_ID: (companyId: string, postId: string) => `/api/v1/content/${companyId}/instagram/posts/${postId}`, // PUT, DELETE
    FACEBOOK_POSTS_BY_POST_ID: (companyId: string, postId: string) => `/api/v1/content/${companyId}/facebook/posts/${postId}`, // PUT, DELETE
    LINKEDIN_POSTS_BY_POST_ID: (companyId: string, postId: string) => `/api/v1/content/${companyId}/linkedin/posts/${postId}`, // PUT, DELETE
    GENERATE_POSTS_PRODUCTS: (companyId: string) => `/api/v1/content/${companyId}/generate/posts/products`, // POST
  },
  CHANNEL: {
    CONFIG: (companyId: string) => `/api/v1/channel/${companyId}/config`, // POST, GET, PUT
  },
  BLOGS: {
    GENERATE: (companyId: string) => `/api/v1/blog/${companyId}/generate`, // POST
    SAVE: (companyId: string) => `/api/v1/blog/${companyId}/save`, // POST
    BY_COMPANY_ID: (companyId: string) => `/api/v1/blogs/${companyId}`, // GET
    BY_BLOG_ID: (companyId: string, blogId: string) => `/api/v1/blogs/${companyId}/${blogId}`, // GET, DELETE
    SCHEDULE: (companyId: string, blogId: string) => `/api/v1/blogs/${companyId}/${blogId}/schedule`, // PUT
  },
  NEWSLETTERS: {
    GENERATE: (companyId: string) => `/api/v1/newsletter/${companyId}/generate`, // POST
    SAVE: (companyId: string) => `/api/v1/newsletter/${companyId}/save`, // POST
    BY_COMPANY_ID: (companyId: string) => `/api/v1/newsletters/${companyId}`, // GET
    BY_NEWSLETTER_ID: (companyId: string, newsletterId: string) => `/api/v1/newsletters/${companyId}/${newsletterId}`, // GET, DELETE
    SCHEDULE: (companyId: string, newsletterId: string) => `/api/v1/newsletters/${companyId}/${newsletterId}/schedule`, // PUT
  },
  IMAGE_CONFIG: {
    CREATE: "/api/v1/image/config", // POST, PUT
    BY_COMPANY_ID: (companyId: string) => `/api/v1/image/config/${companyId}`, // GET
  },
  INSTAGRAM: {
    LOGIN: "/api/v1/auth/instagram/login", // GET
    CALLBACK: "/api/v1/auth/instagram/callback", // GET
    VERIFY: "/api/v1/auth/instagram/verify", // GET
    LOGOUT: "/api/v1/auth/instagram/logout", // DELETE
    POST: "/api/v1/auth/instagram/post", // POST
    POSTS: "/api/v1/auth/instagram/posts", // GET
    REFRESH: "/api/v1/auth/instagram/refresh", // POST
    ACCOUNT: "/api/v1/auth/instagram/account", // GET
    ACCOUNT_SELECT: "/api/v1/auth/instagram/account/select", // POST
  },
  FACEBOOK: {
    AUTH_URL_FACEBOOK_INSTAGRAM: "/api/v1/facebook/auth_url/facebook_instagram", // GET
    AUTH_URL_FACEBOOK_ONLY: "/api/v1/facebook/auth_url/facebook_only", // GET
    AUTH_URL: "/api/v1/facebook/auth_url", // GET
    CALLBACK: "/api/v1/facebook/callback", // GET
    SELECT_PAGE: "/api/v1/facebook/select_page", // POST
    PUBLISH: "/api/v1/facebook/publish", // POST
    POSTS_PUBLISHED: "/api/v1/facebook/posts_published", // GET
    DELETE_POST: "/api/v1/facebook/delete_post", // DELETE
    EDIT_POST: "/api/v1/facebook/edit_post", // PUT
    LOGOUT: "/api/v1/facebook/logout", // DELETE
    PAGES_POSTS: (pageId: string) => `/api/v1/facebook/pages/${pageId}/posts`, // GET
    DATA_DELETION: "/api/v1/facebook/data-deletion", // POST
    DEAUTHORIZE: "/api/v1/facebook/deauthorize", // POST
    DATA_DELETION_STATUS: "/api/v1/facebook/data-deletion-status", // GET
    FACEBOOK_ACCOUNT: "/api/v1/facebook/facebook/account", // GET
  },
  WHATSAPP: {
    CHECK_TWILIO: "/api/v1/whatsapp/check-twilio", // GET
    TEST_BY_PHONE_NUMBER: (phoneNumber: string) => `/api/v1/whatsapp/test/${phoneNumber}`, // GET
    COMPANY_BY_COMPANY_ID: (companyId: string) => `/api/v1/whatsapp/company/${companyId}`, // GET, PUT
    COMPANY_LOGOUT: (companyId: string) => `/api/v1/whatsapp/company/${companyId}/logout`, // DELETE
    THEMES_STATUS: (themeId: string) => `/api/v1/whatsapp/themes/${themeId}/status`, // GET
    POSTS_STATUS: (postId: string) => `/api/v1/whatsapp/posts/${postId}/status`, // GET
    COMPANY_THEMES: (companyId: string) => `/api/v1/whatsapp/company/${companyId}/themes`, // GET
    COMPANY_POSTS: (companyId: string) => `/api/v1/whatsapp/company/${companyId}/posts`, // GET
    POSTS_SEND_BY_POST_ID: (postId: string) => `/api/v1/whatsapp/posts/send/${postId}`, // POST
    THEMES_SEND_BY_THEME_ID: (themeId: string) => `/api/v1/whatsapp/themes/send/${themeId}`, // POST
    MATCH_REPLIES: "/api/v1/whatsapp/match-replies", // GET
    MATCH_REPLIES_BATCH: "/api/v1/whatsapp/match-replies-batch", // GET
    MATCH_REPLIES_GLOBAL: "/api/v1/whatsapp/match-replies-global", // GET
    SEND_REMINDERS: "/api/v1/whatsapp/send-reminders", // POST
  },
  WEBHOOKS: {
    TWILIO_WHATSAPP: "/api/v1/webhooks/twilio/whatsapp", // POST
    SENDGRID: "/api/v1/webhooks/sendgrid", // POST
    VONAGE_DELIVERY_RECEIPT: "/api/v1/webhooks/vonage/delivery-receipt", // POST
    VONAGE_FALLBACK: "/api/v1/webhooks/vonage/fallback", // POST, GET
    VONAGE_ANSWER: "/api/v1/webhooks/vonage/answer", // POST, GET
    TRANSCRIPT: "/api/v1/webhook/transcript", // POST
    VAPI: "/api/v1/vapi-webhook", // POST
    HEALTH: "/api/v1/webhook/health", // GET
  },
  LINKEDIN: {
    CONNECT_START: "/api/v1/linkedin/connect/start", // POST
    CONNECT_CALLBACK: "/api/v1/linkedin/connect/callback", // POST
    CALLBACK: "/api/v1/linkedin/callback", // GET
    ACCOUNTS: "/api/v1/linkedin/accounts", // GET
    LOGOUT: "/api/v1/linkedin/logout", // DELETE
    POSTS: "/api/v1/linkedin/posts", // POST
    POSTS_BY_POST_ID: (postId: string) => `/api/v1/linkedin/posts/${postId}`, // GET
    ALL_POSTS: "/api/v1/linkedin/all-posts", // GET
    ACCOUNT_SELECT: "/api/v1/linkedin/account/select", // POST
    CONNECTED_PAGE: "/api/v1/linkedin/connected-page", // GET
  },
  TELEGRAM: {
    COMPANIES: "/api/v1/telegram/companies", // GET
    REGISTER_COMPANY: "/api/v1/telegram/register-company", // POST
    POST_SEND: "/api/v1/telegram/post-send", // POST
    POST_STATUS: "/api/v1/telegram/post-status", // GET
    BOT_LINK_BY_COMPANY_ID: (companyId: string) => `/api/v1/telegram/bot-link/${companyId}`, // GET
    COMPANY_CHATS: (companyId: string) => `/api/v1/telegram/company/${companyId}/chats`, // GET
    COMPANY_REJECTED_POSTS: (companyId: string) => `/api/v1/telegram/company/${companyId}/rejected-posts`, // GET
    CHAT_BY_CHAT_ID: (companyId: string, chatId: string) => `/api/v1/telegram/${companyId}/chatid/${chatId}`, // DELETE
    THEMESEND: "/api/v1/telegram/themesend", // POST
    THEME_SELECTION_STATUS: "/api/v1/telegram/theme-selection-status", // GET
    WEBHOOK: "/api/v1/telegram/webhook", // POST
    SET_WEBHOOK: "/api/v1/telegram/set-webhook", // POST
    GET_WEBHOOK_INFO: "/api/v1/telegram/get-webhook-info", // GET
  },
  TIKTOK: {
    LOGIN: "/api/v1/auth/tiktok/login", // GET
    CALLBACK: "/api/v1/auth/tiktok/callback", // GET
    VIDEO_UPLOAD: "/api/v1/tiktok/video_upload", // POST
    VIDEO_URL_POST: "/api/v1/tiktok/video_url/post", // POST
    VIDEO_URL_PUBLISH: "/api/v1/tiktok/video_url/publish", // POST
    LOGOUT: "/api/v1/tiktok/logout", // PUT
    ACCOUNT: "/api/v1/tiktok/account", // GET
    GENERATE_VIDEO: "/api/v1/tiktok/generate_video", // POST
    POSTS: "/api/v1/tiktok/posts", // GET
  },
  META_ADS: {
    ADACCOUNTS: "/api/v1/me/adaccounts", // GET
    BOOST: "/api/v1/boost", // POST
    FACEBOOK_POST: "/api/v1/boost/facebook-post", // POST
    INSTAGRAM_POST: "/api/v1/boost/instagram-post", // POST
    POST_RECOMMENDATION: (companyId: string, postId: string) => `/api/v1/boost/${companyId}/post/${postId}/recommendation`, // POST
    LOCATION_LOOKUP: "/api/v1/location_lookup", // GET
  },
  FAQS: {
    UPLOAD: "/api/v1/upload-faq", // POST
    COMPANY_FAQS: (companyId: string) => `/api/v1/${companyId}/faqs`, // GET
    BY_FAQ_UUID: (faqUuid: string) => `/api/v1/faqs/${faqUuid}`, // GET, PUT, DELETE
  },
  DOCUMENTS: {
    UPLOAD_FILES: "/api/v1/upload-files", // POST
    UPLOAD_URLS: "/api/v1/upload-urls", // POST
    UPLOAD_IMAGES: "/api/v1/upload-images", // POST
    BY_UPLOAD_METHOD_UUID: (uploadMethodUuid: string) => `/api/v1/upload-methods/${uploadMethodUuid}`, // PATCH
    COMPANY_DOCUMENTS: (companyId: string) => `/api/v1/${companyId}/documents`, // GET
    COMPANY_URLS: (companyId: string) => `/api/v1/${companyId}/urls`, // GET
    BY_DOCUMENT_UUID: (documentUuid: string) => `/api/v1/documents/${documentUuid}`, // DELETE
  },
  CHATBOTS: {
    CREATE: "/api/v1/chatbots", // POST
    COMPANY_CHATBOTS: (companyId: string) => `/api/v1/chatbots/${companyId}/chatbots`, // GET
    SETTINGS: (chatbotId: string) => `/api/v1/chatbots/${chatbotId}/settings`, // GET
    LEAD_FIELDS: (chatbotId: string) => `/api/v1/chatbots/${chatbotId}/lead-fields`, // POST
    LEAD_FIELDS_BY_FIELD_ID: (fieldId: string) => `/api/v1/chatbots/lead-fields/${fieldId}`, // PATCH, DELETE
    BY_CHATBOT_ID: (chatbotId: string) => `/api/v1/chatbots/${chatbotId}`, // PATCH, DELETE
    CONVERSATION: (chatbotId: string) => `/api/v1/chatbots/${chatbotId}/conversation`, // POST
    CONVERSATIONS_CHAT: (conversationId: string) => `/api/v1/chatbots/conversations/${conversationId}/chat`, // POST
    CONVERSATIONS_CLOSE: (conversationId: string) => `/api/v1/chatbots/conversations/${conversationId}/close`, // POST
  },
  CHAT: {
    QUERY: (companyId: string) => `/api/v1/chat/${companyId}/query`, // POST
  },
  AGENTS: {
    CREATE: "/api/v1/agents/", // POST
    BY_AGENT_ID: (agentId: string) => `/api/v1/agents/${agentId}`, // GET, PATCH, DELETE
    COMPANY_BY_COMPANY_ID: (companyId: string) => `/api/v1/agents/company/${companyId}`, // GET
    TOOLS: (agentId: string) => `/api/v1/agents/${agentId}/tools`, // PATCH
    COMPANY_GENERATE_DESCRIPTION: (companyId: string) => `/api/v1/agents/company/${companyId}/generate-description`, // POST
    COMPANY_TOGGLE_CALLS: (companyId: string) => `/api/v1/agents/company/${companyId}/toggle-calls`, // PATCH
    COMPANY_CALL_STATUS: (companyId: string) => `/api/v1/agents/company/${companyId}/call-status`, // GET
  },
  AGENT_CONFIG: {
    CREATE: "/api/v1/agent/config", // POST
    COMPANY_BY_COMPANY_ID: (companyId: string) => `/api/v1/agent/config/company/${companyId}`, // GET
    BY_CONFIG_UUID: (configUuid: string) => `/api/v1/agent/config/${configUuid}`, // DELETE, PUT
  },
  VOICES: {
    LANGUAGES: "/api/v1/voices/languages", // GET
    LIST: "/api/v1/voices", // GET
  },
  KNOWLEDGE_BASE: {
    UPLOAD: "/api/v1/kb/upload", // POST
    TOGGLE: "/api/v1/kb/toggle", // PATCH
    BY_ASSISTANT_ID: (assistantId: string) => `/api/v1/kb/${assistantId}`, // GET
    DELETE: "/api/v1/kb", // DELETE
    TOOL: "/api/v1/kb/tool", // PATCH
  },
  KB_INSIGHTS: {
    SURVEYS: (companyId: string) => `/api/v1/kb-insights/${companyId}/surveys`, // GET
    SURVEYS_HISTORY: (companyId: string) => `/api/v1/kb-insights/${companyId}/surveys/history`, // GET
    SURVEYS_BY_SURVEY_UUID: (companyId: string, surveyUuid: string) => `/api/v1/kb-insights/${companyId}/surveys/${surveyUuid}`, // PATCH
    SURVEYS_QUESTIONS_BY_QUESTION_ID: (companyId: string, surveyUuid: string, questionId: string) => `/api/v1/kb-insights/${companyId}/surveys/${surveyUuid}/questions/${questionId}`, // DELETE
    SURVEYS_REGENERATE_ALL: (companyId: string) => `/api/v1/kb-insights/${companyId}/surveys/regenerate`, // POST
    SURVEYS_REGENERATE_ONE: (companyId: string, surveyUuid: string) => `/api/v1/kb-insights/${companyId}/surveys/${surveyUuid}/regenerate`, // POST
    SURVEYS_RESPONSES: (companyId: string, surveyUuid: string) => `/api/v1/kb-insights/${companyId}/surveys/${surveyUuid}/responses`, // GET, POST, PATCH
    ANALYZE: (companyId: string) => `/api/v1/kb-insights/${companyId}/analyze`, // POST
  },
  ADMIN_CATEGORIES: {
    LIST: "/api/v1/admin/categories", // GET, POST
    BY_CATEGORY_ID: (categoryId: string | number) => `/api/v1/admin/categories/${categoryId}`, // GET, PATCH, DELETE
    PUBLISH: (categoryId: string | number) => `/api/v1/admin/categories/${categoryId}/publish`, // POST
  },
  CATEGORIES: {
    LIST: "/api/v1/categories", // GET
  },
  ADMIN_PROMPTS: {
    LIST: "/api/v1/admin/prompts", // POST, GET
    BY_PROMPT_ID: (promptId: string | number) => `/api/v1/admin/prompts/${promptId}`, // GET, PATCH, DELETE
    PUBLISH: (promptId: string | number) => `/api/v1/admin/prompts/${promptId}/publish`, // POST
  },
  PROMPTS: {
    GET_PROMPT: "/api/v1/get-prompt", // POST
  },
  TOOLS: {
    CATALOG: "/api/v1/tools/catalog", // GET
  },
  QUALITY: {
    CALLS: "/api/v1/quality/calls", // GET
    CALLS_BY_CALL_ID: (callId: string) => `/api/v1/quality/calls/${callId}`, // GET
    CALLS_RATE: (callId: string) => `/api/v1/quality/calls/${callId}/rate`, // POST
    CALLS_BATCH: "/api/v1/quality/calls/batch", // POST
    COMPANIES: "/api/v1/quality/companies", // GET
    AGENTS: "/api/v1/quality/agents", // GET
    DASHBOARD: "/api/v1/quality/dashboard", // GET
    INSIGHTS: "/api/v1/quality/insights", // GET
    GENERATE_REPORT: "/api/v1/quality/generate-report", // POST
    EXPORT_CSV: "/api/v1/quality/export/csv", // GET
  },
  TELEPHONY: {
    SEARCH_NUMBERS: "/api/v1/telephony/search-numbers", // GET
    COMPANY_BUY_AND_LINK: (companyUuid: string) => `/api/v1/telephony/company/${companyUuid}/buy-and-link`, // POST
    COMPANY_STATUS: (companyUuid: string) => `/api/v1/telephony/company/${companyUuid}/status`, // GET
  },
  VAPI: {
    STREAM_WS: "/api/v1/vapi-stream/vapi-stream", // WS
    TOOL_CALL: "/api/v1/tool-call", // POST
    INBOUND_BY_AGENT_UUID: (agentUuid: string) => `/api/v1/vapi/inbound/${agentUuid}`, // POST
    TTS: "/api/v1/tts", // POST
    PROMPTS: "/api/v1/vapi/prompts", // GET
    CATEGORIES: "/api/v1/vapi/categories", // GET
    DICTIONARIES: "/api/v1/vapi/dictionaries", // POST, GET
    DICTIONARIES_BY_DICTIONARY_ID: (dictionaryId: string) => `/api/v1/vapi/dictionaries/${dictionaryId}`, // GET, DELETE
    DICTIONARIES_LINK: (dictionaryId: string) => `/api/v1/vapi/dictionaries/${dictionaryId}/link`, // GET, POST
    PROMPTS_UNLINK: (promptTemplateId: string | number) => `/api/v1/vapi/prompts/${promptTemplateId}/unlink`, // DELETE
    CATEGORIES_UNLINK: (promptTemplateId: string | number) => `/api/v1/vapi/categories/${promptTemplateId}/unlink`, // DELETE
    DICTIONARIES_ADD_RULES: (dictionaryId: string) => `/api/v1/vapi/dictionaries/${dictionaryId}/add-rules`, // POST
    DICTIONARIES_REMOVE_RULES: (dictionaryId: string) => `/api/v1/vapi/dictionaries/${dictionaryId}/remove-rules`, // POST
    ASSISTANTS: "/api/v1/vapi/assistants", // GET
    ASSISTANTS_BY_ASSISTANT_ID: (assistantId: string) => `/api/v1/vapi/assistants/${assistantId}`, // PATCH
  },
  EVENTS: {
    LIST: "/api/v1/events/", // GET, POST
    BY_EVENT_ID: (eventId: string) => `/api/v1/events/${eventId}`, // PATCH, DELETE
    BOOKING_STATUS_BY_COMPANY_ID: (companyId: string) => `/api/v1/events/booking-status/${companyId}`, // GET
  },
  CALENDAR: {
    CONFIG: "/api/v1/calendar/config", // POST
    CONFIG_COMPANY_BY_COMPANY_ID: (companyId: string) => `/api/v1/calendar/config/company/${companyId}`, // GET
    CONFIG_BY_CONFIG_UUID: (configUuid: string) => `/api/v1/calendar/config/${configUuid}`, // DELETE, PATCH
  },
  ENIRO: {
    SEARCH: "/api/v1/eniro/search", // GET
  },
  CALL_CONCURRENCY: {
    TODAY: "/api/v1/call-concurrency/today", // GET
    HISTORY: "/api/v1/call-concurrency/history", // GET
  },
  HEALTH: {
    CHECK: "/health", // GET
  },
} as const;


