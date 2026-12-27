import type { IApiResponse } from "@/types/api.type";
import type { IGetReportResponse } from "@/types/report.type";
import { apiClient } from "@/utils/api-utils";

class ReportService {
  getReport() {
    return apiClient<IApiResponse<IGetReportResponse>>("get", "/daily-report");
  }
}

export const reportService = new ReportService();
