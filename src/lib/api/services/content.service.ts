import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  ContentRequest,
  ContentSaveRequest,
  EditImageRequest,
  GeneratePostsFromProductsResponse,
  SchedularRequest,
  FacebookPostGetResponse,
  InstagramPostGetResponse,
  LinkedinPostGetResponse,
} from "@/lib/api/types/api.types";

export const contentService = {
  /** POST /api/v1/content/{company_id}/generate/instagram */
  generateImageInstagram: (companyId: string, data: ContentRequest) =>
    api.post<unknown>(ENDPOINTS.CONTENT.GENERATE_INSTAGRAM(companyId), data).then((res) => res.data),
  /** POST /api/v1/content/{company_id}/generate/facebook */
  generateImageFacebook: (companyId: string, data: ContentRequest) =>
    api.post<unknown>(ENDPOINTS.CONTENT.GENERATE_FACEBOOK(companyId), data).then((res) => res.data),
  /** POST /api/v1/content/{company_id}/generate/linkedin */
  generateImageLinkedin: (companyId: string, data: ContentRequest) =>
    api.post<unknown>(ENDPOINTS.CONTENT.GENERATE_LINKEDIN(companyId), data).then((res) => res.data),
  /** POST /api/v1/content/{company_id}/regenerate/image */
  regenerateImage: (companyId: string) =>
    api.post<unknown>(ENDPOINTS.CONTENT.REGENERATE_IMAGE(companyId)).then((res) => res.data),
  /** POST /api/v1/content/{company_id}/edit/image */
  editImage: (companyId: string, data: EditImageRequest) =>
    api.post<unknown>(ENDPOINTS.CONTENT.EDIT_IMAGE(companyId), data).then((res) => res.data),
  /** GET /api/v1/content/{company_id}/instagram/post/{post_id} */
  getInstagramPost: (companyId: string, postId: string) =>
    api.get<InstagramPostGetResponse>(ENDPOINTS.CONTENT.INSTAGRAM_POST_BY_POST_ID(companyId, postId)).then((res) => res.data),
  /** GET /api/v1/content/{company_id}/facebook/post/{post_id} */
  getFacebookPost: (companyId: string, postId: string) =>
    api.get<FacebookPostGetResponse>(ENDPOINTS.CONTENT.FACEBOOK_POST_BY_POST_ID(companyId, postId)).then((res) => res.data),
  /** GET /api/v1/content/{company_id}/linkedin/post/{post_id} */
  getLinkedinPost: (companyId: string, postId: string) =>
    api.get<LinkedinPostGetResponse>(ENDPOINTS.CONTENT.LINKEDIN_POST_BY_POST_ID(companyId, postId)).then((res) => res.data),
  /** GET /api/v1/content/{company_id}/variation/{theme_index} */
  getSocialMediaPostsWithThemeIndex: (companyId: string, themeIndex: string | number, params: { month_id: number; channel: string }) =>
    api.get<unknown>(ENDPOINTS.CONTENT.VARIATION_BY_THEME_INDEX(companyId, themeIndex), { params }).then((res) => res.data),
  /** GET /api/v1/content/{company_id}/instagram/posts */
  getAllInstagramPosts: (companyId: string) =>
    api.get<InstagramPostGetResponse[]>(ENDPOINTS.CONTENT.INSTAGRAM_POSTS(companyId)).then((res) => res.data),
  /** GET /api/v1/content/{company_id}/facebook/posts */
  getAllFacebookPosts: (companyId: string) =>
    api.get<FacebookPostGetResponse[]>(ENDPOINTS.CONTENT.FACEBOOK_POSTS(companyId)).then((res) => res.data),
  /** GET /api/v1/content/{company_id}/linkedin/posts */
  getAllLinkedinPosts: (companyId: string) =>
    api.get<LinkedinPostGetResponse[]>(ENDPOINTS.CONTENT.LINKEDIN_POSTS(companyId)).then((res) => res.data),
  /** POST /api/v1/content/{company_id}/schedule/create */
  createScheduledPosts: (companyId: string, data: SchedularRequest) =>
    api.post<unknown>(ENDPOINTS.CONTENT.SCHEDULE_CREATE(companyId), data).then((res) => res.data),
  /** POST /api/v1/content/{company_id}/instagram/save */
  saveInstagramPostToDb: (companyId: string, data: ContentSaveRequest) =>
    api.post<unknown>(ENDPOINTS.CONTENT.INSTAGRAM_SAVE(companyId), data).then((res) => res.data),
  /** POST /api/v1/content/{company_id}/facebook/save */
  saveFacebookPostToDb: (companyId: string, data: ContentSaveRequest) =>
    api.post<unknown>(ENDPOINTS.CONTENT.FACEBOOK_SAVE(companyId), data).then((res) => res.data),
  /** POST /api/v1/content/{company_id}/linkedin/save */
  saveLinkedinPostToDb: (companyId: string, data: ContentSaveRequest) =>
    api.post<unknown>(ENDPOINTS.CONTENT.LINKEDIN_SAVE(companyId), data).then((res) => res.data),
  /** PUT /api/v1/content/{company_id}/instagram/posts/{post_id} */
  updateInstagramPost: (companyId: string, postId: string, data: ContentSaveRequest) =>
    api.put<unknown>(ENDPOINTS.CONTENT.INSTAGRAM_POSTS_BY_POST_ID(companyId, postId), data).then((res) => res.data),
  /** DELETE /api/v1/content/{company_id}/instagram/posts/{post_id} */
  deleteInstagramPost: (companyId: string, postId: string) =>
    api.delete<unknown>(ENDPOINTS.CONTENT.INSTAGRAM_POSTS_BY_POST_ID(companyId, postId)).then((res) => res.data),
  /** PUT /api/v1/content/{company_id}/facebook/posts/{post_id} */
  updateFacebookPost: (companyId: string, postId: string, data: ContentSaveRequest) =>
    api.put<unknown>(ENDPOINTS.CONTENT.FACEBOOK_POSTS_BY_POST_ID(companyId, postId), data).then((res) => res.data),
  /** DELETE /api/v1/content/{company_id}/facebook/posts/{post_id} */
  deleteFacebookPost: (companyId: string, postId: string) =>
    api.delete<unknown>(ENDPOINTS.CONTENT.FACEBOOK_POSTS_BY_POST_ID(companyId, postId)).then((res) => res.data),
  /** PUT /api/v1/content/{company_id}/linkedin/posts/{post_id} */
  updateLinkedinPost: (companyId: string, postId: string, data: ContentSaveRequest) =>
    api.put<unknown>(ENDPOINTS.CONTENT.LINKEDIN_POSTS_BY_POST_ID(companyId, postId), data).then((res) => res.data),
  /** DELETE /api/v1/content/{company_id}/linkedin/posts/{post_id} */
  deleteLinkedinPost: (companyId: string, postId: string) =>
    api.delete<unknown>(ENDPOINTS.CONTENT.LINKEDIN_POSTS_BY_POST_ID(companyId, postId)).then((res) => res.data),
  /** POST /api/v1/content/{company_id}/generate/posts/products */
  generatePostsFromProducts: (companyId: string, data: FormData | undefined, params: { channel: string; month_id?: number | null; aspect_ratio?: string; custom_prompt?: string | null }) =>
    api.post<GeneratePostsFromProductsResponse>(ENDPOINTS.CONTENT.GENERATE_POSTS_PRODUCTS(companyId), data, { params }).then((res) => res.data),
} as const;
