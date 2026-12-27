import { useState } from "react";
import { Download } from "lucide-react";

import { ROLE_CONFIG } from "@/components/constants/role-config";
import {
  BaseTable,
  type TableColumn,
} from "@/components/re-useable/base-table";
import { Button } from "@/components/ui/button";
import { useExportAuditLogs, useGetAuditLogs } from "@/hooks/use-audit";
import { cn } from "@/lib/utils";
import type { TAuditCategory } from "@/types/audit.type";
import { formatTime } from "@/utils/date-utils";

import { DashboardWrapper } from "../shared/dashboard-wrapper";
import { QueryStateWrapper } from "../shared/query-state-wrapper";
import { ActionColumn, WhoColumn } from "./components/table-columns";

export default function AuditTrialPage() {
  const [activeFilter, setActiveFilter] = useState<TAuditCategory | "all">(
    "all",
  );

  const { mutate: downloadAudit, isPending: isDownloadingAudit } =
    useExportAuditLogs();

  const {
    data: auditData,
    isLoading,
    isError,
    refetch: refetchAuditLogs,
  } = useGetAuditLogs({
    page: 1,
    filter: activeFilter === "all" ? undefined : activeFilter,
  });

  const AUDIT_LOGS = (auditData?.data || []).map((log) => ({
    id: log.logId,
    time: formatTime(log.createdAt),
    who: {
      name: log.user.fullName,
      role: ROLE_CONFIG[log.user.role],
    },
    action: { action: log.action, tag: log.category },
    details: log.details,
    "log-id": log.logId,
  }));

  const data =
    activeFilter === "all"
      ? AUDIT_LOGS
      : AUDIT_LOGS.filter((row) => {
          const tag = row.action.tag;

          return tag === activeFilter;
        });

  const TABLE_DATA: IAuditTrialRow[] = data.map((row) => ({
    ...row,
    who: <WhoColumn name={row.who.name} role={row.who.role} />,
    action: <ActionColumn action={row.action.action} tag={row.action.tag} />,
  }));

  return (
    <DashboardWrapper
      page="Audit Trial"
      description="Every change to stock or sales by staff is recorded here and can’t be edited or deleted. You can export the audit logs for your records."
      outlineAction={{
        icon: Download,
        label: "Export",
        action: () => downloadAudit(undefined),
        isLoading: isDownloadingAudit,
      }}
    >
      <>
        <div className="flex items-center gap-1.5">
          {[
            "all" as const,
            "sales" as const,
            "stock" as const,
            "prescription" as const,
            "user" as const,
            "session" as const,
            "system" as const,
          ].map((filter) => {
            const isActive = activeFilter === filter;

            return (
              <Button
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "text-sm font-medium leading-5 rounded-full hover:bg-[#1A2A44] capitalize",
                  {
                    "bg-[#0F1729] text-white": isActive,
                    "bg-white text-[#5B6474] hover:bg-gray-200": !isActive,
                  },
                )}
              >
                {filter}
              </Button>
            );
          })}
        </div>

        <QueryStateWrapper
          isLoading={isLoading}
          isError={isError}
          isEmpty={!TABLE_DATA.length}
          loadingText="Loading audit logs..."
          errorTitle="Failed to load audit logs"
          errorMessage="Something went wrong while fetching audit logs. Please try again."
          emptyTitle="No audit logs found"
          emptyMessage="There are no audit logs available at the moment."
          onRetry={refetchAuditLogs}
        >
          <BaseTable
            columns={TABLE_COLUMNS}
            data={TABLE_DATA}
            keyExtractor={(row) => row.id}
            classNames={{
              table: "border-2 border-[#E3E6EB] bg-white rounded-[12px]",
              tableHeader: "[&_tr]:border-[#E3E6EB]",
              tableHead: "text-xs font-medium leading-4 text-[#5B6474]",
              tableRow: "border-[#E3E6EB]",
            }}
          />
        </QueryStateWrapper>
      </>
    </DashboardWrapper>
  );
}

const TABLE_COLUMNS: TableColumn<IAuditTrialRow>[] = [
  { key: "time", label: "Time" },
  { key: "who", label: "Who" },
  { key: "action", label: "Action" },
  { key: "details", label: "Details" },
  { key: "log-id", label: "Log ID" },
];

interface IAuditTrialRow {
  id: string;
  time: string;
  who: React.ReactNode;
  action: React.ReactNode;
  details: string;
  "log-id": string;
}
