import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  TranscriptRequest,
  VapiWebhookBody,
  VapiWebhookExtractResponse,
} from "@/lib/api/types/api.types";

export const webhooksService = {
  /** POST /api/v1/webhooks/twilio/whatsapp */
  whatsappWebhook: (data: unknown) =>
    api.post<unknown>(ENDPOINTS.WEBHOOKS.TWILIO_WHATSAPP, data).then((res) => res.data),
  /** POST /api/v1/webhooks/sendgrid */
  sendgridWebhook: () =>
    api.post<unknown>(ENDPOINTS.WEBHOOKS.SENDGRID).then((res) => res.data),
  /** POST /api/v1/webhooks/vonage/delivery-receipt */
  vonageWebhook: () =>
    api.post<unknown>(ENDPOINTS.WEBHOOKS.VONAGE_DELIVERY_RECEIPT).then((res) => res.data),
  /** POST /api/v1/webhooks/vonage/fallback */
  vonageVoiceFallbackPost: () =>
    api.post<unknown>(ENDPOINTS.WEBHOOKS.VONAGE_FALLBACK).then((res) => res.data),
  /** GET /api/v1/webhooks/vonage/fallback */
  vonageVoiceFallbackGet: () =>
    api.get<unknown>(ENDPOINTS.WEBHOOKS.VONAGE_FALLBACK).then((res) => res.data),
  /** POST /api/v1/webhooks/vonage/answer */
  vonageVoiceAnswerPost: () =>
    api.post<unknown>(ENDPOINTS.WEBHOOKS.VONAGE_ANSWER).then((res) => res.data),
  /** GET /api/v1/webhooks/vonage/answer */
  vonageVoiceAnswerGet: () =>
    api.get<unknown>(ENDPOINTS.WEBHOOKS.VONAGE_ANSWER).then((res) => res.data),
  /** POST /api/v1/webhook/transcript */
  webhookTranscript: (data: TranscriptRequest) =>
    api.post<unknown>(ENDPOINTS.WEBHOOKS.TRANSCRIPT, data).then((res) => res.data),
  /** POST /api/v1/vapi-webhook */
  vapiWebhook: (data: VapiWebhookBody) =>
    api.post<VapiWebhookExtractResponse>(ENDPOINTS.WEBHOOKS.VAPI, data).then((res) => res.data),
  /** GET /api/v1/webhook/health */
  transcriptHealth: () =>
    api.get<unknown>(ENDPOINTS.WEBHOOKS.HEALTH).then((res) => res.data),
} as const;
