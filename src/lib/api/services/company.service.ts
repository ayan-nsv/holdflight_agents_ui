import { ENDPOINTS } from "../endpoints";
import api from "@/components/auth/firebase_auth/client";
import { Timestamp } from "firebase/firestore";
import { CompanyResponse } from "../types/api.types";

export interface CompaniesInBatch {
    company_name: string,
    logo_url: string,
    url: string,
    company_info: Text,
    industry: string,
}

export interface CompanyFeature {
    id: number;
    uuid: string;
    company_id: number;
    feature_id: number;
    created_at: Timestamp;
    updated_at: Timestamp;
}
export interface NotificationEmail {
    uuid: string;
    company_name: string;
    notification_email_recipients: string[] | null;
}



export const companyService = {
    getAll: async () => {
      const response = await api.get<CompanyResponse[]>(
        ENDPOINTS.COMPANY.LIST
      );
  
      return response.data;
    },
  
    getById: async (id: string) => {
      const response = await api.get<CompanyResponse>(
        ENDPOINTS.COMPANY.BY_COMPANY_ID(id)
      );
  
      return response.data;
    },

    getCompanyFeatureById: async (id: string) => {
      const response = await api.get<CompanyFeature[]>(
        ENDPOINTS.COMPANY.COMPANY_FEATURE_BY_COMPANY_ID(id)
      );
  
      return response.data;
    },

    updateFeatures: async () => {
        const response = await api.put<CompanyResponse[]>(
        ENDPOINTS.COMPANY.FEATURE
      );
  
      return response.data;
    },

    createCompany: async (company: CompanyResponse) => {
      const response = await api.post<CompanyResponse>(
        ENDPOINTS.COMPANY.LIST,
        company
      );
  
      return response.data;
    },

    putCompanyById: async (id: string, company: CompanyResponse) => {
      const response = await api.put<CompanyResponse>(
        ENDPOINTS.COMPANY.BY_COMPANY_ID(id),
        company
      );
  
      return response.data;
    },

    deleteCompanyById: async (id: string) => {
      const response = await api.delete<unknown>(
        ENDPOINTS.COMPANY.BY_COMPANY_ID(id)
      );
  
      return response.data;
    },

    patchCompanyById: async (id: string, company: CompanyResponse) => {
      const response = await api.patch<CompanyResponse>(
        ENDPOINTS.COMPANY.BY_COMPANY_ID(id),
        company
      );
  
      return response.data;
    },

    sendNotificationEmails: async (companyId: string, emails: string[]) => {
      const response = await api.post<NotificationEmail[]>(
        ENDPOINTS.COMPANY.NOTIFICATION_EMAILS,
        {
          company_id: companyId,
          emails: emails
        }
      );
  
      return response.data;
    },
    getCompaniesInBatch: async (companies: string[]) => {
      const response = await api.post<CompaniesInBatch[]>(
        ENDPOINTS.COMPANY.COMPANIES_IN_BATCH,{
          company_uuids: companies
        }
      );
  
      return response.data;
    },
  };



