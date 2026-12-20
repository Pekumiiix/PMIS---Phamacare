import { useQuery } from "@tanstack/react-query";

import { auditService } from "@/services/audit.service";
import type { IGetAuditLogsPayload } from "@/types/audit.type";

export function useGetAuditLogs(payload: IGetAuditLogsPayload) {
  return useQuery({
    queryKey: ["audit-logs", payload],
    queryFn: () => auditService.getAuditLogs(payload),
  });
}

export function useExportAuditLogs() {
  return useQuery({
    queryKey: ["export-audit-logs"],
    queryFn: () => auditService.exportAuditLogs(),
  });
}
