import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  BlogRequest,
  BlogSaveRequest,
} from "@/lib/api/types/api.types";

export const blogsService = {
  /** POST /api/v1/blog/{company_id}/generate */
  createBlog: (companyId: string, data: BlogRequest) =>
    api.post<unknown>(ENDPOINTS.BLOGS.GENERATE(companyId), data).then((res) => res.data),
  /** POST /api/v1/blog/{company_id}/save */
  saveBlog: (companyId: string, data: BlogSaveRequest) =>
    api.post<unknown>(ENDPOINTS.BLOGS.SAVE(companyId), data).then((res) => res.data),
  /** GET /api/v1/blogs/{company_id} */
  getBlogsByCompanyId: (companyId: string) =>
    api.get<unknown>(ENDPOINTS.BLOGS.BY_COMPANY_ID(companyId)).then((res) => res.data),
  /** GET /api/v1/blogs/{company_id}/{blog_id} */
  getBlogById: (companyId: string, blogId: string) =>
    api.get<unknown>(ENDPOINTS.BLOGS.BY_BLOG_ID(companyId, blogId)).then((res) => res.data),
  /** DELETE /api/v1/blogs/{company_id}/{blog_id} */
  deleteBlog: (companyId: string, blogId: string) =>
    api.delete<unknown>(ENDPOINTS.BLOGS.BY_BLOG_ID(companyId, blogId)).then((res) => res.data),
  /** PUT /api/v1/blogs/{company_id}/{blog_id}/schedule */
  updateBlog: (companyId: string, blogId: string, data: BlogSaveRequest) =>
    api.put<unknown>(ENDPOINTS.BLOGS.SCHEDULE(companyId, blogId), data).then((res) => res.data),
} as const;
