import type { IApiResponse } from "@/types/api.type";
import type {
  IGetAuditLogsPayload,
  IGetAuditLogsResponse,
} from "@/types/audit.type";
import { apiClient } from "@/utils/api-utils";

class AuditService {
  getAuditLogs(payload: IGetAuditLogsPayload) {
    return apiClient<IApiResponse<IGetAuditLogsResponse[]>>(
      "get",
      "/audit",
      payload,
    );
  }

  exportAuditLogs() {
    return apiClient<Blob>("get", "/audit/export");
  }
}

export const auditService = new AuditService();
