import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  BookingStatusResponse,
  EventBase,
  EventUpdate,
} from "@/lib/api/types/api.types";

export const eventsService = {
  /** GET /api/v1/events/ */
  readEvents: (params: { company_id: string; max_results?: number; timezone?: string | null }) =>
    api.get<Array<Record<string, unknown>>>(ENDPOINTS.EVENTS.LIST, { params }).then((res) => res.data),
  /** POST /api/v1/events/ */
  createEvent: (data: EventBase, params: { company_id: string }) =>
    api.post<unknown>(ENDPOINTS.EVENTS.LIST, data, { params }).then((res) => res.data),
  /** PATCH /api/v1/events/{event_id} */
  updateEvent: (eventId: string, data: EventUpdate, params: { company_id: string }) =>
    api.patch<unknown>(ENDPOINTS.EVENTS.BY_EVENT_ID(eventId), data, { params }).then((res) => res.data),
  /** DELETE /api/v1/events/{event_id} */
  deleteEvent: (eventId: string, params: { company_id: string }) =>
    api.delete<unknown>(ENDPOINTS.EVENTS.BY_EVENT_ID(eventId), { params }).then((res) => res.data),
  /** GET /api/v1/events/booking-status/{company_id} */
  getBookingStatus: (companyId: string) =>
    api.get<BookingStatusResponse>(ENDPOINTS.EVENTS.BOOKING_STATUS_BY_COMPANY_ID(companyId)).then((res) => res.data),
} as const;
