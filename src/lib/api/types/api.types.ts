/* Generated from the backend OpenAPI schema. Do not edit by hand. */
import { Timestamp } from "firebase/firestore";

export interface CompanyResponse {
  id: number;
  uuid: string;
  company_name: string;
  url: string;
  address: Text;
  company_info: Text,
  industry: string,
  target_group: Text,
  tone_analysis: Text,
  logo_url: string,
  favicon_url: string,
  theme_colors: string,
  products: string[],
  keywords: string[],
  fonts_typography: string[],
  matched_fonts: JSON,
  product_categories: JSON,
  tier: string,
  agent_category:string,
  created_at: Timestamp,
  updated_at: Timestamp,
  composition_and_style?: string,
  environment_settings?: string,
  image_types_and_animation?: string,
  keywords_for_ai_image_generation?: string,
  lighting_and_color_tone?: string,
  subjects_and_people?: string,
  technology_elements?: string,
  theme_and_atmosphere?: string,
  analyzed_images_urls?: string[] | null,
  image_urls ?: string[] | null;
}


export interface AddCompanyUserRequest {
  company_id: string;
  company_user_payload: Array<CompanyUserPayload>;
}

export interface AgentByCompanyResponse {
  success?: boolean;
  message?: string | null;
  data?: Array<AgentResponse>;
}

export interface AgentConfigCreate {
  company_id: string;
  name: string;
  selected_voice: string;
  type: "service_agent" | "appointment_agent";
  greeting_message: Record<string, string>;
  is_fallback_enabled?: boolean;
  fallback_message?: Record<string, string> | null;
  fallback_email_recipients?: Array<string> | null;
  is_agent_active?: boolean;
  phone_number?: string | null;
  telephony_provider?: string | null;
  telephony_provider_number_id?: string | null;
  caller_data_collection?: Record<string, unknown> | null;
  callback_settings?: Record<string, unknown> | null;
}

export interface AgentConfigItem {
  uuid: string;
  company_id: string;
  name: string;
  selected_voice: string;
  type: string;
  greeting_message: Record<string, unknown>;
  is_fallback_enabled: boolean;
  fallback_message?: Record<string, unknown> | null;
  fallback_email_recipients?: Array<string> | null;
  is_agent_active: boolean;
  phone_number?: string | null;
  telephony_provider?: string | null;
  telephony_provider_number_id?: string | null;
  caller_data_collection?: Record<string, unknown> | null;
  callback_settings?: Record<string, unknown> | null;
  created_at: string;
  updated_at?: string | null;
}

export interface AgentConfigResponse {
  success: boolean;
  message?: string | null;
  error?: string | null;
  data?: AgentConfigItem | null;
}

export interface AgentConfigUpdate {
  name?: string | null;
  selected_voice?: string | null;
  type?: "service_agent" | "appointment_agent" | null;
  greeting_message?: Record<string, string> | null;
  is_fallback_enabled?: boolean | null;
  fallback_message?: Record<string, string> | null;
  fallback_email_recipients?: Array<string> | null;
  is_agent_active?: boolean | null;
  phone_number?: string | null;
  telephony_provider?: string | null;
  telephony_provider_number_id?: string | null;
  caller_data_collection?: Record<string, unknown> | null;
  callback_settings?: Record<string, unknown> | null;
}

export interface AgentCreate {
  company_id: string;
  agent_id?: string | null;
  agent_name: string;
  company_name?: string | null;
  agent_type: AgentType;
  agent_language: AgentLanguage;
  voice_id: string;
  description?: string | null;
  category_id: number;
  prompt_template_id?: number | null;
  prompt_text?: string | null;
  first_message: string;
  fallback_message?: string | null;
  service?: string | null;
  service_context?: boolean;
  services?: Array<ServiceItem> | null;
  locations?: Array<ServiceAreaLocation> | null;
  vapi_response?: Record<string, unknown> | null;
  knowledge_base_file_names?: Array<string> | null;
  knowledge_tool_id?: string | null;
  transfer_number: string;
  transfer_tool_id?: string | null;
  phone_number?: string | null;
  telephony_provider?: string | null;
  telephony_provider_number_id?: string | null;
  vapi_phone_number_id?: string | null;
  hook_config?: Record<string, unknown> | null;
}

export interface AgentKnowledgeToolResponse {
  id: number;
  agent_id: number;
  knowledge_key: string;
  file_ids?: Array<string>;
  vapi_response?: Record<string, unknown> | null;
  tool_id: string;
}

export type AgentLanguage = "english" | "swedish";

export interface AgentResponse {
  id: number;
  company_id: string;
  company_name?: string | null;
  agent_id?: string | null;
  agent_name: string;
  agent_type: AgentType;
  agent_language: AgentLanguage;
  voice_id: string;
  description?: string | null;
  category_id?: number | null;
  prompt_template_id?: number | null;
  prompt_text?: string | null;
  first_message?: string | null;
  fallback_message?: string | null;
  service?: string | null;
  service_context?: boolean;
  services?: Array<ServiceItem> | null;
  locations?: Array<Record<string, unknown>> | null;
  vapi_response?: Record<string, unknown> | null;
  knowledge_base_file_names?: Array<string> | null;
  knowledge_tool_id?: string | null;
  transfer_number?: string | null;
  transfer_tool_id?: string | null;
}

export interface AgentToggleCallsRequest {
  is_active: boolean;
}

export interface AgentToolUpdateRequest {
  tool_id: string;
  action: string;
}

export type AgentType = "customer_support" | "appointment_booking";

export interface AgentUpdate {
  agent_language?: AgentLanguage | null;
  agent_name?: string | null;
  agent_type?: AgentType | null;
  category_id?: number | null;
  description?: string | null;
  first_message?: string | null;
  locations?: Array<ServiceAreaLocation> | null;
  services?: Array<ServiceItem> | null;
  transfer_number?: string | null;
  voice_id?: string | null;
}

export interface AnalyzeKBData {
  summary: SummaryItem;
  gaps: Array<GapItem>;
  surveys: Array<SurveyItem>;
  survey_count?: number;
}

export interface AnalyzeKBPayload {
  used_for?: string | null;
  focus_areas?: Array<string> | null;
  max_questions?: number | null;
  force_regenerate?: boolean;
}

export interface AnalyzeKBResponse {
  success: boolean;
  message?: string | null;
  error?: string | null;
  data?: AnalyzeKBData | null;
}

export interface BatchCallRequest {
  call_ids: Array<string>;
}

export type BidStrategy = "LOWEST_COST_WITHOUT_CAP" | "LOWEST_COST_WITH_BID_CAP";

export type BillingEvent = "APP_INSTALLS" | "IMPRESSIONS" | "LINK_CLICKS" | "PAGE_LIKES" | "POST_ENGAGEMENT";

export interface BillingUsageResponse {
  ecoId: string;
  overage_minutes: number;
  sms_sent: number;
  periodStart: string;
  periodEnd: string;
  agentCategory?: string | null;
}

export interface BlogRequest {
  theme?: string | null;
  theme_title?: string | null;
  theme_description: string;
  regional_language?: string | null;
}

export interface BlogSaveRequest {
  title?: string | null;
  meta_description?: string | null;
  introduction?: string | null;
  sections?: Array<BlogSection> | null;
  conclusion?: string | null;
  call_to_action?: string | null;
  theme_index?: number | null;
  scheduled_datetime?: string | null;
  status?: string | null;
  month_id?: number | null;
}

export interface BlogSection {
  heading: string;
  content: string;
}

export interface Body_facebook_data_deletion_api_v1_facebook_data_deletion_post {
  signed_request: string;
}

export interface Body_facebook_deauthorize_api_v1_facebook_deauthorize_post {
  signed_request: string;
}

export interface Body_generate_tiktok_video_api_v1_tiktok_generate_video_post {
  query: string;
  ratio: string;
  resolution: string;
  duration: number;
}

export interface Body_link_dictionary_to_prompt_api_v1_vapi_dictionaries__dictionary_id__link_post {
  prompt_template_id?: number | null;
  category_id?: number | null;
}

export interface Body_post_video_upload_api_v1_tiktok_video_upload_post {
  video: File | Blob;
}

export interface Body_refresh_token_api_v1_auth_instagram_refresh_post {
  access_token: string;
}

export interface Body_upload_files_api_v1_kb_upload_post {
  assistant_id: string;
  files: Array<File | Blob>;
}

export interface Body_upload_files_api_v1_upload_files_post {
  files: Array<File | Blob>;
  company_id: string;
  user_id?: string | null;
  used_for?: string | null;
}

export interface Body_upload_images_api_v1_upload_images_post {
  files: Array<File | Blob>;
  company_id: string;
  user_id?: string | null;
}

export interface Body_whatsapp_webhook_api_v1_webhooks_twilio_whatsapp_post {
  From: string;
  Body: string;
  MessageSid: string;
}

export interface BookingStatusResponse {
  booking: boolean;
  ac?: string | null;
}

export interface BoostFacebookPostRequest {
  ad_account_id: string;
  name: string;
  objective: Objective;
  status: Status;
  bid_strategy?: BidStrategy | null;
  bid_amount?: number | null;
  daily_budget: number;
  special_ad_categories?: Array<SpecialAdCategory>;
  special_ad_category_country?: Array<string> | null;
  engagement_audience?: boolean | null;
  optimization_goal?: OptimizationGoal | null;
  billing_event?: BillingEvent | null;
  destination_type?: DestinationType | null;
  targeting?: Targeting | null;
  promoted_object?: PromotedObject | null;
  dsa_payor?: string | null;
  dsa_beneficiary?: string | null;
  object_story_id?: string | null;
  page_id?: string | null;
  object_story_spec?: CreativeObjectStorySpec | null;
}

export interface BoostInstagramPostRequest {
  ad_account_id: string;
  name: string;
  objective: Objective;
  status: Status;
  bid_strategy?: BidStrategy | null;
  bid_amount?: number | null;
  daily_budget: number;
  special_ad_categories?: Array<SpecialAdCategory>;
  special_ad_category_country?: Array<string> | null;
  engagement_audience?: boolean | null;
  optimization_goal?: OptimizationGoal | null;
  billing_event?: BillingEvent | null;
  destination_type?: DestinationType | null;
  targeting?: Targeting | null;
  promoted_object?: PromotedObject | null;
  dsa_payor?: string | null;
  dsa_beneficiary?: string | null;
  source_instagram_media_id: string;
  instagram_user_id: string;
  page_id: string;
  instagram_call_to_action?: CreativeCallToAction | null;
}

export interface BoostMetaPostRequest {
  ad_account_id: string;
  name: string;
  objective: Objective;
  status: Status;
  bid_strategy?: BidStrategy | null;
  bid_amount?: number | null;
  daily_budget: number;
  special_ad_categories?: Array<SpecialAdCategory>;
  special_ad_category_country?: Array<string> | null;
  object_story_id?: string | null;
  object_story_spec?: CreativeObjectStorySpec | null;
  source_instagram_media_id?: string | null;
  instagram_user_id?: string | null;
  page_id?: string | null;
  instagram_call_to_action?: CreativeCallToAction | null;
  engagement_audience?: boolean | null;
  optimization_goal?: OptimizationGoal | null;
  billing_event?: BillingEvent | null;
  destination_type?: DestinationType | null;
  targeting?: Targeting | null;
  promoted_object?: PromotedObject | null;
  dsa_payor?: string | null;
  dsa_beneficiary?: string | null;
}

export interface BotLinkResponse {
  success: boolean;
  bot_link: string;
}

export interface BuyNumberRequest {
  phone_number: string;
  country_code?: string;
}

export interface CalendarConfigCreate {
  company_id: string;
  calendar_provider: "google" | "outlook";
  meeting_duration_minutes?: number;
  buffer_time_minutes?: number;
  booking_window_days?: number;
  min_notice_days?: number;
  days_avail_ahead?: number;
  timezone?: string;
  allowed_days_hours?: Record<string, unknown> | null;
  exception_hours?: Array<Record<string, unknown>> | null;
  support_urgency?: boolean;
  lunch_break?: string | null;
}

export interface CalendarConfigItem {
  uuid: string;
  company_id: string;
  calendar_provider: string;
  meeting_duration_minutes: number;
  buffer_time_minutes: number;
  booking_window_days: number;
  min_notice_days: number;
  days_avail_ahead: number;
  timezone: string;
  allowed_days_hours?: Record<string, unknown> | null;
  exception_hours?: Array<Record<string, unknown>> | null;
  support_urgency?: boolean;
  lunch_break?: string | null;
  created_at: string;
  updated_at?: string | null;
}

export interface CalendarConfigResponse {
  success: boolean;
  message?: string | null;
  error?: string | null;
  data?: CalendarConfigItem | null;
}

export interface CalendarConfigUpdate {
  calendar_provider?: "google" | "outlook" | null;
  meeting_duration_minutes?: number | null;
  buffer_time_minutes?: number | null;
  booking_window_days?: number | null;
  min_notice_days?: number | null;
  days_avail_ahead?: number | null;
  timezone?: string | null;
  allowed_days_hours?: Record<string, unknown> | null;
  exception_hours?: Array<Record<string, unknown>> | null;
  support_urgency?: boolean | null;
  lunch_break?: string | null;
}

export type CallToActionType = "LEARN_MORE" | "SHOP_NOW" | "SIGN_UP" | "BOOK_TRAVEL" | "CONTACT_US" | "DOWNLOAD" | "GET_OFFER" | "GET_QUOTE" | "SUBSCRIBE" | "WATCH_MORE" | "APPLY_NOW" | "BUY_NOW" | "GET_DIRECTIONS" | "MESSAGE_PAGE" | "CALL_NOW" | "LISTEN_NOW" | "WATCH_VIDEO" | "NO_BUTTON";

export interface CaptionRegenerateRequest {
  channel: string;
  caption: string;
  hashtags: Array<string>;
  overlay_text: string;
  company_id: string;
}
export interface CaptionRegenerateResponse{
  caption: string;
}

export interface CategoryCreate {
  name: string;
  description?: string | null;
  is_published?: boolean;
}

export interface CategoryDetailResponse {
  id: number;
  name: string;
  description?: string | null;
  is_published: boolean;
  created_at: string;
  updated_at?: string | null;
  prompts_count?: number;
  published_prompts_count?: number;
  prompts?: Array<CategoryPromptSummary>;
}

export interface CategoryListResponse {
  success?: boolean;
  message?: string | null;
  data?: Array<CategoryResponse>;
}

export interface CategoryPromptSummary {
  id: number;
  agent_type: AgentType;
  language: AgentLanguage;
  version: string;
  tool_count?: number;
  is_published: boolean;
}

export interface CategoryPublish {
  is_published: boolean;
}

export interface CategoryResponse {
  id: number;
  name: string;
  description?: string | null;
  is_published: boolean;
  created_at: string;
  updated_at?: string | null;
  prompts_count?: number;
  published_prompts_count?: number;
}

export interface CategoryUpdate {
  name?: string | null;
  description?: string | null;
  is_published?: boolean | null;
}
export interface ChannelConfigResponse {
  id: number,
  uuid: string,
  company_id: number,
  blog_post_active: boolean,
  blog_post_count: number,
  email_campaign_active: boolean,
  email_campaign_count: number,
  facebook_active: boolean,
  facebook_post_count: number,
  instagram_active: boolean,
  instagram_post_count: number,
  linkedin_active: boolean,
  linkedin_post_count: number,
  tiktok_active: boolean,
  created_at: Timestamp,
  updated_at?: Timestamp | null;
}

export interface ChannelConfigRequest {
  instagram_post_count?: number | null;
  facebook_post_count?: number | null;
  linkedin_post_count?: number | null;
  email_campaign_count?: number | null;
  blog_post_count?: number | null;
  instagram_active?: boolean | null;
  facebook_active?: boolean | null;
  linkedin_active?: boolean | null;
  email_campaign_active?: boolean | null;
  blog_post_active?: boolean | null;
  tiktok_active?: boolean | null;
}

export interface ChatBotCreate {
  company_id: string;
  name: string;
  is_enabled?: boolean;
  greeting_message?: string | null;
  primary_color?: string | null;
  lead_collection_enabled?: boolean;
  lead_recipient_email?: string | null;
  auto_popup?: boolean;
}

export interface ChatBotItem {
  uuid: string;
  company_id?: number | null;
  name: string;
  is_enabled?: boolean | null;
  greeting_message?: string | null;
  primary_color?: string | null;
  lead_collection_enabled?: boolean | null;
  lead_recipient_email?: string | null;
  auto_popup?: boolean | null;
  script?: string | null;
  created_at: string;
  updated_at?: string | null;
}

export interface ChatBotListResponse {
  success: boolean;
  message?: string | null;
  error?: string | null;
  data?: Array<ChatBotItem>;
}

export interface ChatBotResponse {
  success: boolean;
  message?: string | null;
  error?: string | null;
  data?: ChatBotItem | null;
}

export interface ChatBotSettingsItem {
  uuid: string;
  name: string;
  is_enabled?: boolean | null;
  greeting_message?: string | null;
  primary_color?: string | null;
  lead_collection_enabled?: boolean | null;
  lead_recipient_email?: string | null;
  auto_popup?: boolean | null;
  script?: string | null;
  created_at: string;
  updated_at?: string | null;
  lead_fields?: Array<ChatbotLeadFieldItem>;
}

export interface ChatBotSettingsResponse {
  success: boolean;
  message?: string | null;
  error?: string | null;
  data?: ChatBotSettingsItem | null;
}

export interface ChatBotUpdate {
  name?: string | null;
  is_enabled?: boolean | null;
  greeting_message?: string | null;
  primary_color?: string | null;
  lead_collection_enabled?: boolean | null;
  lead_recipient_email?: string | null;
  auto_popup?: boolean | null;
}

export interface ChatData {
  answer: string | null;
}

export interface ChatQuery {
  query: string;
}

export interface ChatbotConversationCloseData {
  conversation_uuid: string;
  ended_at?: string | null;
  lead_created?: boolean;
  captured_fields?: Record<string, unknown>;
  lead?: ChatbotLeadItem | null;
}

export interface ChatbotConversationCloseResponse {
  success: boolean;
  message?: string | null;
  error?: string | null;
  data?: ChatbotConversationCloseData | null;
}

export interface ChatbotConversationItem {
  uuid: string;
  visitor_email?: string | null;
  website_url?: string | null;
  created_at: string;
  updated_at?: string | null;
}

export interface ChatbotConversationResponse {
  success: boolean;
  message?: string | null;
  error?: string | null;
  data?: ChatbotConversationItem | null;
}

export interface ChatbotConversationStartRequest {
  email_id?: string | null;
  website_url?: string | null;
}

export interface ChatbotLeadFieldAddRequest {
  field_name: string;
  is_required?: boolean;
}

export interface ChatbotLeadFieldItem {
  uuid: string;
  field_name: string;
  is_required?: boolean | null;
  created_at: string;
  updated_at?: string | null;
}

export interface ChatbotLeadFieldListResponse {
  success: boolean;
  message?: string | null;
  error?: string | null;
  data?: Array<ChatbotLeadFieldItem>;
}

export interface ChatbotLeadFieldResponse {
  success: boolean;
  message?: string | null;
  error?: string | null;
  data?: ChatbotLeadFieldItem | null;
}

export interface ChatbotLeadFieldUpdate {
  field_name?: string | null;
  is_required?: boolean | null;
}

export interface ChatbotLeadFieldsBulkAddRequest {
  fields: Array<ChatbotLeadFieldAddRequest>;
}

export interface ChatbotLeadItem {
  uuid: string;
  ai_summary?: string | null;
  transcript?: string | null;
  email_sent?: boolean | null;
  status?: string | null;
  created_at: string;
  updated_at?: string | null;
}

export interface ChatbotMessageItem {
  uuid: string;
  sender: string;
  message: string;
  created_at: string;
  updated_at?: string | null;
}

export interface ChatbotTextChatData {
  conversation_uuid: string;
  answer: string;
  visitor_message: ChatbotMessageItem;
  bot_message: ChatbotMessageItem;
}

export interface ChatbotTextChatRequest {
  query: string;
}

export interface ChatbotTextChatResponse {
  success: boolean;
  message?: string | null;
  error?: string | null;
  data?: ChatbotTextChatData | null;
}

export interface City {
  key: string;
  radius: number;
  distance_unit?: string;
}

export interface CompanyBillingPatchRequest {
  tier?: "FREE" | "PAID" | null;
  agent_category?: string | null;
}

export interface CompanyChatInfo {
  chat_id: string;
  company_id: string;
  company_name?: string | null;
  connected_at?: string | null;
  first_name?: string | null;
  username?: string | null;
}

export interface CompanyChatsResponse {
  success: boolean;
  company_id: string;
  chats: Array<CompanyChatInfo>;
}

export interface CompanyConfigCreate {
  company_id: string;
  supported_languages: Array<string>;
  default_language: string;
  location_mode: "on_site" | "digital" | "both";
  company_address?: string | null;
  business_hours?: Record<string, unknown> | null;
  exception_hours?: Array<Record<string, unknown>> | null;
  notification_email_recipients?: Array<string> | null;
  bookings_enabled?: boolean;
  caller_data_collection?: Record<string, unknown> | null;
  callback_settings?: Record<string, unknown> | null;
  phone_no?: string | null;
  phone_summary?: boolean | null;
  email_summary?: boolean | null;
  daily_summary?: boolean | null;
  customer_sms_enabled?: boolean | null;
  sms_email?: string | null;
}

export interface CompanyConfigItem {
  uuid: string;
  company_id: string;
  supported_languages: Array<string>;
  default_language: string;
  location_mode: string;
  company_address?: string | null;
  business_hours?: Record<string, unknown> | null;
  exception_hours?: Array<Record<string, unknown>> | null;
  notification_email_recipients?: Array<string> | null;
  bookings_enabled: boolean;
  caller_data_collection?: Record<string, unknown> | null;
  callback_settings?: Record<string, unknown> | null;
  phone_no?: string | null;
  phone_summary?: boolean | null;
  email_summary?: boolean | null;
  daily_summary?: boolean | null;
  customer_sms_enabled?: boolean | null;
  sms_email?: string | null;
  scheduled_email_time?: string | null;
  scheduled_timezone?: string | null;
  created_at: string;
  updated_at?: string | null;
}

export interface CompanyConfigResponse {
  success: boolean;
  message?: string | null;
  error?: string | null;
  data?: CompanyConfigItem | null;
}

export interface CompanyConfigUpdate {
  supported_languages?: Array<string> | null;
  default_language?: string | null;
  location_mode?: "on_site" | "digital" | "both" | null;
  company_address?: string | null;
  business_hours?: Record<string, unknown> | null;
  exception_hours?: Array<Record<string, unknown>> | null;
  notification_email_recipients?: Array<string> | null;
  bookings_enabled?: boolean | null;
  caller_data_collection?: Record<string, unknown> | null;
  callback_settings?: Record<string, unknown> | null;
  phone_no?: string | null;
  phone_summary?: boolean | null;
  email_summary?: boolean | null;
  daily_summary?: boolean | null;
  customer_sms_enabled?: boolean | null;
  sms_email?: string | null;
}

export interface CompanyFeatureUpdateRequest {
  company_id: string;
  feature_id: number;
  enabled: boolean;
}

export interface CompanyNotificationEmailsRequest {
  company_ids?: Array<string> | null;
  company_id?: string | Array<string> | null;
  all_company?: boolean;
}

export interface CompanyRequest {
  company_name?: string | null;
  url?: string | null;
  company_info?: string | null;
  address?: string | null;
  favicon_url?: string | null;
  fonts_typography?: Array<string> | null;
  industry?: string | null;
  keywords?: Array<string> | null;
  logo_url?: string | null;
  target_group?: string | null;
  theme_colors?: Array<string> | null;
  tone_analysis?: string | null;
  products?: Array<string> | null;
  matched_fonts?: Record<string, unknown> | null;
  product_categories?: Record<string, unknown> | null;
  eco_id?: string | null;
  tier?: "FREE" | "PAID" | null;
  agent_category?: string | null;
  composition_and_style?: string | null;
  environment_settings?: string | null;
  image_types_and_animation?: string | null;
  keywords_for_ai_image_generation?: string | null;
  lighting_and_color_tone?: string | null;
  subjects_and_people?: string | null;
  technology_elements?: string | null;
  theme_and_atmosphere?: string | null;
  analyzed_images?: Array<string> | null;
  analyzed_images_urls?: Array<string> | null;
  image_urls?: Array<string> | null;
}

export interface CompanyUserPayload {
  user_id: string;
  role_id?: number | null;
}

export interface ConcurrencyAlertRecipientsRequest {
  email_recipients: Array<string>;
}

export interface ContentRequest {
  image_prompt: string;
  aspect_ratio?: string;
}

export interface ContentSaveRequest {
  image_url?: string | null;
  caption?: string | null;
  hashtags?: Array<string> | null;
  status?: string | null;
  scheduled_datetime?: string | null;
  scheduled_month?: number | null;
  overlay_text?: string | null;
  month_id?: number | null;
  theme_index?: number | null;
}

export interface CreateDictionaryRequest {
  name: string;
  rules: Array<DictionaryRule>;
  prompt_template_id?: number | null;
  category_id?: number | null;
}

export interface CreativeCallToAction {
  type?: CallToActionType;
  link?: string | null;
}

export interface CreativeLinkData {
  link: string;
  message?: string | null;
  call_to_action_type?: CallToActionType;
  name?: string | null;
  picture?: string | null;
  image_hash?: string | null;
}

export interface CreativeObjectStorySpec {
  page_id: string;
  link_data: CreativeLinkData;
  instagram_user_id?: string | null;
}

export interface DeletePostRequest {
  company_id: string;
  page_id: string;
  post_id: string;
}

export type DestinationType = "WEBSITE" | "APP" | "INSTAGRAM_DIRECT" | "INSTAGRAM_PROFILE" | "FACEBOOK" | "FACEBOOK_PAGE" | "ON_POST" | "ON_PAGE" | "NONE";

export interface DictionaryRule {
  stringToReplace: string;
  type?: string;
  alias: string;
}

export interface DocumentItem {
  uuid: string;
  filename: string | null;
  file_path: string;
  is_selected?: boolean | null;
  used_for?: string | null;
  uploaded_at: string;
}

export interface DocumentsData {
  documents: Array<DocumentItem>;
  pagination: PaginationMeta;
}

export interface DocumentsResponse {
  success: boolean;
  message?: string | null;
  error?: string | null;
  data?: DocumentsData | null;
}

export interface EditImageRequest {
  image_url: string;
  channel: string;
  edit_instruction: string;
  aspect_ratio?: string;
}

export interface EditPostRequest {
  company_id: string;
  page_id: string;
  post_id: string;
  message?: string | null;
}

export interface EventBase {
  summary: string;
  description?: string | null;
  location?: string | null;
  start_time: string;
  end_time: string;
  attendee_emails?: Array<string>;
  timezone?: string;
}

export interface EventUpdate {
  summary?: string | null;
  description?: string | null;
  start_time?: string | null;
  end_time?: string | null;
}

export interface FAQDeletePayload {
  company_id: string;
  user_id?: string | null;
}

export interface FAQDetailData {
  uuid: string;
  question: string;
  answer: string;
  category: string;
  language: string;
}

export interface FAQDetailResponse {
  success: boolean;
  message?: string | null;
  data?: FAQDetailData | null;
  error?: string | null;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQListData {
  faqs: Array<FAQDetailData>;
  pagination: PaginationMeta;
}

export interface FAQListResponse {
  success: boolean;
  message?: string | null;
  data?: FAQListData | null;
  error?: string | null;
}

export interface FAQUpdatePayload {
  company_id: string;
  user_id?: string | null;
  question?: string | null;
  answer?: string | null;
  category?: string | null;
}

export interface FAQUploadData {
  saved_count: number;
}

export interface FAQUploadPayload {
  company_id: string;
  category?: string | null;
  faqs: Array<FAQItem>;
}

export interface FAQUploadResponse {
  success: boolean;
  message?: string | null;
  error?: string | null;
  data?: FAQUploadData | null;
}

export interface GapItem {
  uuid: string;
  topic: string;
  description: string;
  priority: string;
  status: string;
  created_at: string;
}

export interface GeneratePostsFromProductsResponse {
  caption?: string | null;
  hashtags?: Array<string> | null;
  image_url?: string | null;
}

export interface GenerateSurveysData {
  surveys: Array<SurveyItem>;
  survey_count: number;
}

export interface GenerateSurveysResponse {
  success: boolean;
  message?: string | null;
  error?: string | null;
  data?: GenerateSurveysData | null;
}

export interface GeneratedFromSources {
  website?: boolean;
  documents?: boolean;
  knowledge_base?: boolean;
  company_profile?: boolean;
}

export interface GeoLocation {
  countries?: Array<string> | null;
  cities?: Array<City> | null;
}

export interface GetPromptRequest {
  category_id: number;
  agent_type: AgentType;
  language: AgentLanguage;
}

export interface GetPromptResponse {
  success: boolean;
  message?: string | null;
  data?: PromptTemplateResponse | null;
  fallback_used?: boolean;
}

export interface HTTPValidationError {
  detail?: Array<ValidationError>;
}

export interface ImageTypeResponse {
  id: number;
  uuid: string;
  company_id: number;
  image_type: number;
  created_at: Timestamp;
  updated_at: Timestamp;
}
export interface ImageTypeRequest {
  company_id: string;
  image_type: number;
}

export interface IndividualSetting {
  age: 0 | 1;
  gender: 0 | 1;
  geo: 0 | 1;
}

export interface InstalledProductUpdateRequest {
  enabled: boolean;
}

export interface KnowledgeBaseFileDelete {
  assistant_id: string;
  file_id: number;
}

export interface KnowledgeBaseFileResponse {
  id: number;
  assistant_id: string;
  file_name: string;
  file_url?: string | null;
  file_type?: string | null;
  file_size?: number | null;
  vapi_response?: Record<string, unknown> | null;
  vapi_enabled?: boolean;
}

export interface KnowledgeBaseFileToggle {
  file_id: number;
  assistant_id: string;
  toggle: boolean;
}

export interface LogoutResponse {
  success: boolean;
  message: string;
  company_id: string;
  chat_id: string;
}

export interface NewsletterRequest {
  theme: string;
  theme_description: string;
  regional_language?: string | null;
}

export interface NewsletterSaveRequest {
  channel?: string | null;
  subject_line?: string | null;
  preheader?: string | null;
  greeting?: string | null;
  opening_paragraph?: string | null;
  main_content?: string | null;
  practical_tips_section?: string | null;
  call_to_action?: string | null;
  closing?: string | null;
  scheduled_datetime?: string | null;
  status: string;
  month_id?: number | null;
  theme_index?: number | null;
}

export interface NotificationConfigData {
  company_id: string;
  phone_no?: string | null;
  phone_summary?: boolean | null;
  email_summary?: boolean | null;
  email_recipients?: Array<string> | null;
  daily_summary?: boolean | null;
  customer_sms_enabled?: boolean | null;
  sms_email?: string | null;
  scheduled_email_time?: string | null;
  scheduled_timezone?: string | null;
}

export interface NotificationConfigRequest {
  company_id: string;
  phone_no?: string | null;
  phone_summary?: boolean | null;
  email_summary?: boolean | null;
  email_recipients?: Array<string> | null;
  daily_summary?: boolean | null;
  customer_sms_enabled?: boolean | null;
  sms_email?: string | null;
  scheduled_email_time?: string | null;
  scheduled_timezone?: string | null;
}

export interface NotificationConfigResponse {
  success: boolean;
  status_code: number;
  message?: string | null;
  data?: NotificationConfigData | null;
}

export type Objective = "OUTCOME_LEADS" | "OUTCOME_SALES" | "OUTCOME_ENGAGEMENT" | "OUTCOME_AWARENESS" | "OUTCOME_TRAFFIC";

export type OptimizationGoal = "REACH" | "LINK_CLICKS" | "LANDING_PAGE_VIEWS" | "POST_ENGAGEMENT" | "LEAD_GENERATION" | "OFFSITE_CONVERSIONS" | "VALUE" | "APP_INSTALLS";

export interface OutboundCallRequest {
  assistant_id: string;
  phone_number_id: string;
  customer_name: string;
  caller_no: string;
}

export interface PaginationMeta {
  number_of_pages: number;
  current_page: number;
  next?: string | null;
  previous?: string | null;
}

export interface PatchSurveyResponsePayload {
  answers: Array<SurveyAnswerItem>;
  submission_channel?: string | null;
}

export interface PlannerRequest {
  theme_title?: string | null;
  theme_description?: string | null;
  image_type?: number | null;
}

export interface PlannerResponse{
    channel: string;
    image_prompt: string;
    caption: string;
    hashtags: string[];
    overlay_text: string;
    company_id: string;
}

export interface PostCreateRequest {
  company_id: string;
  caption: string;
  media_urls?: Array<string> | null;
}

export interface PostRequest {
  company_id: string;
  ig_user_id: string;
  image_url: string;
  caption?: string | null;
}

export interface PostSendRequest {
  company_id: string;
  caption: string;
  media_url: string;
}

export interface FacebookPostGetResponse{
  id: number;
  uuid : string;
  caption : string;
  channel : string;
  company_id : number;
  image_url : string;
  overlay_text : string;
  hashtags : string[];
  month_id : number;
  scheduled_month : number;
  scheduled_datetime : string;
  status : string;
  theme_index : number;
  variation_index : number;
  created_at : Timestamp;
  updated_at : Timestamp | null;
  platform_post_id : string | null;
}

export interface InstagramPostGetResponse{
  id: number;
  uuid : string;
  caption : string;
  channel : string;
  company_id : number;
  image_url : string;
  overlay_text : string;
  hashtags : string[];
  month_id : number;
  scheduled_month : number;
  scheduled_datetime : string;
  status : string;
  theme_index : number;
  variation_index : number;
  created_at : Timestamp;
  updated_at : Timestamp | null;
  platform_post_id : string | null;
  ig_user_id : string | null;
  page_id : string | null;
}

export interface LinkedinPostGetResponse{
  id: number;
  uuid : string;
  caption : string;
  channel : string;
  company_id : number;
  image_url : string;
  overlay_text : string;
  hashtags : string[];
  month_id : number;
  scheduled_month : number;
  scheduled_datetime : string;
  status : string;
  theme_index : number;
  variation_index : number;
  created_at : Timestamp;
  updated_at : Timestamp | null;
}

export interface PostStatusResponse {
  success: boolean;
  company_id?: string | null;
  post_id?: string | null;
  status: string;
  chat_id?: string | null;
  image_url?: string | null;
  caption?: string | null;
  created_at?: string | null;
  responded_at?: string | null;
  message_id?: number | null;
  source?: string;
}

export interface PromotedObject {
  page_id: string;
}

export interface PromptTemplateCreate {
  category_id: number;
  agent_type: AgentType;
  language: AgentLanguage;
  version?: string;
  prompt: string;
  notes?: string | null;
  tool_ids?: Array<string>;
  is_published?: boolean;
}

export interface PromptTemplateListResponse {
  success?: boolean;
  message?: string | null;
  data?: Array<PromptTemplateResponse>;
}

export interface PromptTemplatePublish {
  is_published: boolean;
}

export interface PromptTemplateResponse {
  id: number;
  category_id: number;
  category_name?: string | null;
  agent_type: AgentType;
  language: AgentLanguage;
  version: string;
  prompt: string;
  notes?: string | null;
  tool_ids?: Array<string>;
  prompt_key?: string | null;
  is_published: boolean;
  created_at: string;
  updated_at?: string | null;
}

export interface PromptTemplateUpdate {
  agent_type?: AgentType | null;
  language?: AgentLanguage | null;
  version?: string | null;
  prompt?: string | null;
  notes?: string | null;
  tool_ids?: Array<string> | null;
  is_published?: boolean | null;
}

export interface PublishPostRequest {
  company_id: string;
  id: string;
  target: string;
  message?: string | null;
  image_url?: string | null;
}

export interface RatingPayload {
  overall_rating: number;
  name_correctness: number;
  numbers_correctness: number;
  address_correctness: number;
  is_silent?: boolean;
  hung_up?: boolean;
  hallucinated?: boolean;
  summary?: string;
}

export interface RegenerateSurveyQuestionsPayload {
  question_ids: Array<string>;
}

export interface RegenerateSurveysPayload {
  survey_ids: Array<string>;
  max_questions?: number | null;
}

export interface RegisterCompanyRequest {
  company_id: string;
  telegram_username?: string | null;
  chat_id?: string | null;
}

export interface RegisterCompanyResponse {
  success: boolean;
  chat_id: string;
  company_id: string;
  data: Record<string, unknown>;
}

export interface RejectedPostInfo {
  post_id?: string | null;
  chat_id?: string | null;
  image_url?: string | null;
  caption?: string | null;
  status: string;
  created_at?: string | null;
  responded_at?: string | null;
  message_id?: number | null;
  company_id?: string | null;
}

export interface RejectedPostsResponse {
  success: boolean;
  company_id: string;
  rejected_posts: Array<RejectedPostInfo>;
}

export interface RemoveCompanyUserRequest {
  company_id: string;
  users: Array<string>;
}

export interface ReportRequest {
  agent_id?: string | null;
  period?: string | null;
  prompt?: string | null;
  call_ids?: Array<string> | null;
  report_type?: string;
}

export interface RoleRequest {
  company_id: string;
}

export interface SaveSurveyResponsePayload {
  status: string;
  submission_channel?: string;
  answers?: Array<SurveyAnswerItem>;
}

export interface SchedularRequest {
  theme?: string | null;
  theme_description?: string | null;
  scheduled_month?: number | null;
  month_id?: number | null;
  theme_index?: number | null;
  image_type?: number | null;
}

export interface SelectPageRequest {
  company_id: string;
  page_id: string;
}

export interface SendPostByCompanyRequest {
  company_id: string;
  image_url: string;
  caption: string;
  post_id?: string | null;
}

export interface SendPostByCompanyResponse {
  success: boolean;
  message: string;
  chat_id: string;
  company_id: string;
  approval_key?: string | null;
}

export interface ServiceAreaLocation {
  id: string;
  name: string;
  geoType: "MUNICIPALITY" | "REGION";
  country: string;
}

export interface ServiceItem {
  name: string;
  description?: string | null;
  primary?: boolean;
}

export interface SourceInfo {
  source?: string;
  video_url: string;
}

export type SpecialAdCategory = "NONE" | "EMPLOYMENT" | "HOUSING" | "CREDIT" | "ISSUES_ELECTIONS_POLITICS" | "ONLINE_GAMBLING_AND_GAMING" | "FINANCIAL_PRODUCTS_SERVICES";

export type Status = "ACTIVE" | "PAUSED" | "ARCHIVED" | "DELETED";

export interface SummaryItem {
  uuid: string;
  summary_text: string;
  covered_topics?: Array<string> | null;
  source_chunk_count: number;
  used_for?: string | null;
  created_at: string;
}

export interface SurveyAnswerItem {
  question_id: string;
  answer?: string | boolean | number | Array<string> | null;
  selected_options?: Array<string> | null;
  other_text?: string | null;
}

export interface SurveyAnswerReconciliation {
  removed_question_ids?: Array<string>;
  invalidated_question_ids?: Array<string>;
}

export interface SurveyItem {
  survey_id: string;
  survey_title: string;
  survey_description?: string | null;
  survey_category: string;
  company_id: string;
  language: string;
  generated_from: GeneratedFromSources;
  version: number;
  previous_version_id?: string | null;
  status?: string;
  questions?: Array<SurveyQuestionItem>;
}

export interface SurveyListData {
  surveys: Array<SurveyItem>;
}

export interface SurveyListResponse {
  success: boolean;
  message?: string | null;
  error?: string | null;
  data?: SurveyListData | null;
}

export interface SurveyQuestionItem {
  question_id: string;
  type: string;
  question: string;
  knowledge_base_category: string;
  allowed_channels?: Array<string>;
  options?: Array<string> | null;
  allow_other?: boolean | null;
  voice_prompt?: string | null;
  confirmation_prompt?: string | null;
  voice_answer_format?: string | null;
}

export interface SurveyResponse {
  success: boolean;
  message?: string | null;
  error?: string | null;
  data?: SurveyItem | null;
}

export interface SurveyResponseRecord {
  response_id: string;
  survey_id: string;
  company_id: string;
  status: string;
  submission_channel: string;
  submitted_at?: string | null;
  answers?: Array<SurveyAnswerItem>;
}

export interface SurveyResponseRecordData {
  response: SurveyResponseRecord;
}

export interface SurveyResponseRecordResponse {
  success: boolean;
  message?: string | null;
  error?: string | null;
  data?: SurveyResponseRecordData | null;
}

export interface SyncToolRequest {
  tool_id: string;
}

export interface Targeting {
  user_os?: Array<"iOS" | "Android" | "Android_ver_4.2_and_above" | "iOS_ver_8.0_to_9.0"> | null;
  age_min?: number | null;
  age_max?: number | null;
  age_range?: Array<number> | null;
  genders?: Array<1 | 2 | 3> | null;
  geo_locations?: GeoLocation | null;
  targeting_automation?: TargetingAutomation | null;
}

export interface TargetingAutomation {
  advantage_audience?: 0 | 1;
  individual_setting?: IndividualSetting | null;
}
export interface ThemeResponse {
  id: number;
  uuid: string;
  company_id: number;
  month_id: number;
  data: ThemeInfo[] | { month: string; month_id: number; themes: ThemeInfo[] };
  month: string;
  created_at: Timestamp;
  updated_at?: Timestamp | null;
}
export interface ThemeInfo {
  theme_title?: string;
  theme_description?: string;
  pillar?: string | null;
  /** legacy field names */
  title?: string;
  description?: string;
}

export interface ThemeSelectionStatusResponse {
  success: boolean;
  company_id: string;
  theme_id: string;
  status: string;
  selected_theme?: number | null;
  selected_theme_title?: string | null;
  chat_id?: string | null;
  themes?: Array<unknown> | null;
  created_at?: string | null;
  responded_at?: string | null;
  message_id?: number | null;
  month?: string | null;
}

export interface ThemeSendResponse {
  success: boolean;
  message: string;
  chat_id: string;
  company_id: string;
  selection_key?: string | null;
}

export interface TikTokPullUploadRequest {
  source_info: SourceInfo;
}

export interface ToolCatalogItem {
  tool_id: string;
  name: string;
}

export interface ToolCatalogResponse {
  success?: boolean;
  message?: string | null;
  data?: Array<ToolCatalogItem>;
}

export interface TranscriptRequest {
  call_id?: string | null;
  assistant_id: string;
  customer_number?: string | null;
  customer_name?: string | null;
  transcript: string;
  call_duration?: number | null;
  calendar_address?: string | null;
  used_book_appointment?: boolean;
  meeting_link?: string | null;
  meeting_time?: string | null;
  meeting_date?: string | null;
  event_id?: string | null;
  customer_provided_phone?: boolean;
  call_started_at?: string | null;
  call_ended_at?: string | null;
}

export interface UpdateSurveyData {
  survey: SurveyItem;
  answer_reconciliation?: SurveyAnswerReconciliation | null;
}

export interface UpdateSurveyPayload {
  survey_title?: string | null;
  survey_description?: string | null;
  questions?: Array<SurveyQuestionItem> | null;
}

export interface UpdateSurveyResponse {
  success: boolean;
  message?: string | null;
  error?: string | null;
  data?: UpdateSurveyData | null;
}

export interface UpdateUserCompanyRoleRequest {
  company_id: string;
  user_uuid: string;
  role: string;
}

export interface UpdateUserRequest {
  user_id: string;
  name?: string | null;
  is_admin?: boolean | null;
  is_active?: boolean | null;
  profile_image?: string | null;
}

export interface UploadFilesData {
  uploaded_files: Array<UploadedFileResponse>;
}

export interface UploadFilesResponse {
  success: boolean;
  message?: string | null;
  error?: string | null;
  data?: UploadFilesData | null;
}

export interface UploadMethodSelectionData {
  id: number;
  uuid: string;
  is_selected: boolean;
}

export interface UploadMethodSelectionPayload {
  is_selected: boolean;
}

export interface UploadMethodSelectionResponse {
  success: boolean;
  message?: string | null;
  data?: UploadMethodSelectionData | null;
  error?: string | null;
}

export interface UploadUrlsData {
  uploaded_urls: Array<UploadedUrlResponse>;
}

export interface UploadUrlsPayload {
  company_id: string;
  urls: Array<string>;
  user_id?: string | null;
  used_for?: UploadUsedFor | null;
}

export interface UploadUrlsResponse {
  success: boolean;
  message?: string | null;
  error?: string | null;
  data?: UploadUrlsData | null;
}

export type UploadUsedFor = "chat" | "voice_call" | "chat_and_voice_call" | "market_planner";

export interface UploadedFileResponse {
  file_path: string;
}

export interface UploadedUrlResponse {
  url: string;
  status: string;
  uuid?: string | null;
  user_id?: string | null;
  error?: string | null;
}

export interface UrlItem {
  uuid: string;
  url: string;
  filename?: string | null;
  is_selected?: boolean | null;
  used_for?: string | null;
  user_id?: string | null;
  uploaded_at: string;
}

export interface UrlsData {
  urls: Array<UrlItem>;
  pagination: PaginationMeta;
}

export interface UrlsResponse {
  success: boolean;
  message?: string | null;
  error?: string | null;
  data?: UrlsData | null;
}

export interface UsageWarningCheckRequest {
  trigger?: "CALL_COMPLETED" | "SCHEDULED" | "MANUAL";
  callId?: string | null;
}

export interface UsageWarningCheckResponse {
  ecoId: string;
  tier: string;
  included_minutes: number;
  used_minutes: number;
  remaining_minutes: number;
  usage_percentage: number;
  warning_threshold_percentage: number;
  warning_sent: boolean;
  reason?: "BELOW_THRESHOLD" | "ALREADY_SENT_THIS_MONTH" | "NO_RECIPIENTS" | null;
  periodStart: string;
  periodEnd: string;
}

export interface UserRequest {
  email?: string | null;
  name?: string | null;
  is_admin?: boolean | null;
  is_active?: boolean | null;
  profile_image?: string | null;
  joined_at?: string | null;
  last_login?: string | null;
  firebase_uid?: string | null;
}

export interface UserSignupRequest {
  email: string;
  password: string;
}

export interface ValidationError {
  loc: Array<string | number>;
  msg: string;
  type: string;
}

export interface VapiWebhookBody {
  message?: Record<string, unknown> | null;
}

export interface VapiWebhookExtractResponse {
  assistant_id: string;
  call_id: string;
  call_number: string;
  customer_name?: string | null;
  transcript: string;
  meeting_link?: string | null;
  meeting_time?: string | null;
  meeting_date?: string | null;
  call_duration?: number | null;
  calendar_address?: string | null;
  used_book_appointment?: boolean;
  event_id?: string | null;
  customer_provided_phone?: boolean;
}

export interface WhatsAppNumberBody {
  phone_number: string;
}

export interface WrappedChatResponse {
  success: boolean;
  message: string;
  data: ChatData;
}

export interface products__market_planner__social_media__meta__whatsapp__schemas__whatsapp_schema__ThemeSendRequest {
  company_id: string;
  month?: string | null;
  option1_title?: string | null;
  option1_desc?: string | null;
  option2_title?: string | null;
  option2_desc?: string | null;
}

export interface products__market_planner__social_media__telegram__schema__telegram_schema__ThemeSendRequest {
  company_id: string;
  themes: Array<ThemeInfo>;
  theme_id: string;
  month?: string | null;
}
