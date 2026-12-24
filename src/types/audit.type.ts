import type { TRoleType } from "./user.type";

// Models

export type TAuditAction =
  | "sale_completed"
  | "sale_blocked"
  | "batch_added"
  | "prescriprion_entered"
  | "prescription_verified"
  | "order_placed"
  | "signed_in"
  | "signed_out"
  | "batch_removed"
  | "user_deactivated"
  | "user_activated"
  | "user_deleted"
  | "user_created"
  | "prescription_rejected"
  | "scheduled_backup"
  | "password_reset";

export type TAuditCategory =
  "sales" | "stock" | "prescription" | "user" | "system" | "session";

// Payloads

export interface IGetAuditLogsPayload {
  page: number | undefined;
  filter: TAuditCategory | undefined;
}

// Responses

export interface IGetAuditLogsResponse {
  logId: string;
  action: TAuditAction;
  details: string;
  category: TAuditCategory;
  createdAt: string;
  updatedAt: string;
  user: {
    id: string;
    fullName: string;
    role: TRoleType;
  };
}
