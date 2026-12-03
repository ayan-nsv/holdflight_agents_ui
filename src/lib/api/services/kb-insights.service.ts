import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  AnalyzeKBPayload,
  AnalyzeKBResponse,
  GenerateSurveysResponse,
  PatchSurveyResponsePayload,
  RegenerateSurveyQuestionsPayload,
  RegenerateSurveysPayload,
  SaveSurveyResponsePayload,
  SurveyListResponse,
  SurveyResponse,
  SurveyResponseRecordResponse,
  UpdateSurveyPayload,
  UpdateSurveyResponse,
} from "@/lib/api/types/api.types";

export const kbInsightsService = {
  /** GET /api/v1/kb-insights/{company_id}/surveys */
  listSurveys: (companyId: string, params?: { limit?: number; include_archived?: boolean }) =>
    api.get<SurveyListResponse>(ENDPOINTS.KB_INSIGHTS.SURVEYS(companyId), { params }).then((res) => res.data),
  /** GET /api/v1/kb-insights/{company_id}/surveys/history */
  listSurveyHistoryRoute: (companyId: string, params?: { limit?: number }) =>
    api.get<SurveyListResponse>(ENDPOINTS.KB_INSIGHTS.SURVEYS_HISTORY(companyId), { params }).then((res) => res.data),
  /** PATCH /api/v1/kb-insights/{company_id}/surveys/{survey_uuid} */
  patchSurvey: (companyId: string, surveyUuid: string, data: UpdateSurveyPayload) =>
    api.patch<UpdateSurveyResponse>(ENDPOINTS.KB_INSIGHTS.SURVEYS_BY_SURVEY_UUID(companyId, surveyUuid), data).then((res) => res.data),
  /** DELETE /api/v1/kb-insights/{company_id}/surveys/{survey_uuid}/questions/{question_id} */
  deleteSurveyQuestionRoute: (companyId: string, surveyUuid: string, questionId: string) =>
    api.delete<UpdateSurveyResponse>(ENDPOINTS.KB_INSIGHTS.SURVEYS_QUESTIONS_BY_QUESTION_ID(companyId, surveyUuid, questionId)).then((res) => res.data),
  /** POST /api/v1/kb-insights/{company_id}/surveys/regenerate */
  regenerateSurveysRoute: (companyId: string, data: RegenerateSurveysPayload) =>
    api.post<GenerateSurveysResponse>(ENDPOINTS.KB_INSIGHTS.SURVEYS_REGENERATE_ALL(companyId), data).then((res) => res.data),
  /** POST /api/v1/kb-insights/{company_id}/surveys/{survey_uuid}/regenerate */
  regenerateSurveyRoute: (companyId: string, surveyUuid: string, data?: RegenerateSurveyQuestionsPayload | null, params?: { max_questions?: number; question_ids?: Array<string> | null }) =>
    api.post<SurveyResponse>(ENDPOINTS.KB_INSIGHTS.SURVEYS_REGENERATE_ONE(companyId, surveyUuid), data, { params }).then((res) => res.data),
  /** GET /api/v1/kb-insights/{company_id}/surveys/{survey_uuid}/responses */
  getSurveyAnswers: (companyId: string, surveyUuid: string) =>
    api.get<SurveyResponseRecordResponse>(ENDPOINTS.KB_INSIGHTS.SURVEYS_RESPONSES(companyId, surveyUuid)).then((res) => res.data),
  /** POST /api/v1/kb-insights/{company_id}/surveys/{survey_uuid}/responses */
  saveSurveyAnswers: (companyId: string, surveyUuid: string, data: SaveSurveyResponsePayload) =>
    api.post<SurveyResponseRecordResponse>(ENDPOINTS.KB_INSIGHTS.SURVEYS_RESPONSES(companyId, surveyUuid), data).then((res) => res.data),
  /** PATCH /api/v1/kb-insights/{company_id}/surveys/{survey_uuid}/responses */
  patchSurveyAnswers: (companyId: string, surveyUuid: string, data: PatchSurveyResponsePayload) =>
    api.patch<SurveyResponseRecordResponse>(ENDPOINTS.KB_INSIGHTS.SURVEYS_RESPONSES(companyId, surveyUuid), data).then((res) => res.data),
  /** POST /api/v1/kb-insights/{company_id}/analyze */
  analyzeKb: (companyId: string, data: AnalyzeKBPayload) =>
    api.post<AnalyzeKBResponse>(ENDPOINTS.KB_INSIGHTS.ANALYZE(companyId), data).then((res) => res.data),
} as const;
