import { useMutation, useQuery } from "@tanstack/react-query";

import { auditService } from "@/services/audit.service";
import type { IGetAuditLogsPayload } from "@/types/audit.type";

export function useGetAuditLogs(payload: IGetAuditLogsPayload) {
  return useQuery({
    queryKey: ["audit-logs", payload],
    queryFn: () => auditService.getAuditLogs(payload),
  });
}

export function useExportAuditLogs() {
  return useMutation({
    mutationFn: auditService.exportAuditLogs,
    onSuccess: (data) => {
      const blob =
        data instanceof Blob
          ? data
          : new Blob([data], { type: "text/csv;charset=utf-8;" });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `audit-trail-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    },
  });
}
