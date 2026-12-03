import api from "@/components/auth/firebase_auth/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type {
  AddCompanyUserRequest,
  RemoveCompanyUserRequest,
  RoleRequest,
  UpdateUserCompanyRoleRequest,
  UpdateUserRequest,
  UserRequest,
  UserSignupRequest,
} from "@/lib/api/types/api.types";

export const usersService = {
  /** GET /api/v1/users */
  getUsers: () =>
    api.get<unknown>(ENDPOINTS.USERS.LIST).then((res) => res.data),
  /** POST /api/v1/users */
  createUser: (data: UserRequest) =>
    api.post<unknown>(ENDPOINTS.USERS.LIST, data).then((res) => res.data),
  /** PUT /api/v1/users */
  updateUser: (data: UpdateUserRequest) =>
    api.put<unknown>(ENDPOINTS.USERS.LIST, data).then((res) => res.data),
  /** GET /api/v1/users/{user_uuid} */
  getUser: (userUuid: string) =>
    api.get<unknown>(ENDPOINTS.USERS.BY_USER_UUID(userUuid)).then((res) => res.data),
  /** POST /api/v1/users/role */
  getUserRole: (data: RoleRequest) =>
    api.post<unknown>(ENDPOINTS.USERS.ROLE, data).then((res) => res.data),
  /** PATCH /api/v1/users/company-role */
  updateUserCompanyRole: (data: UpdateUserCompanyRoleRequest) =>
    api.patch<unknown>(ENDPOINTS.USERS.COMPANY_ROLE, data).then((res) => res.data),
  /** POST /api/v1/users/companies */
  getUserCompanies: (params: { firebase_uid: string }) =>
    api.post<unknown>(ENDPOINTS.USERS.COMPANIES, undefined, { params }).then((res) => res.data),
  /** POST /api/v1/users/companies/add */
  addCompanyUsers: (data: AddCompanyUserRequest) =>
    api.post<unknown>(ENDPOINTS.USERS.COMPANIES_ADD, data).then((res) => res.data),
  /** DELETE /api/v1/users/companies/remove */
  removeCompanyUsers: (data: RemoveCompanyUserRequest) =>
    api.delete<unknown>(ENDPOINTS.USERS.COMPANIES_REMOVE, { data }).then((res) => res.data),
  /** POST /api/v1/user/signup/request */
  requestUserSignup: (data: UserSignupRequest) =>
    api.post<unknown>(ENDPOINTS.USERS.SIGNUP_REQUEST, data).then((res) => res.data),
} as const;
