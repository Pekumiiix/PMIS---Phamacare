import type { TAuditAction, TAuditCategory } from "@/types/audit.type";

export function WhoColumn({ name, role }: { name: string; role: string }) {
  return (
    <div className="flex flex-col">
      <p className="text-sm font-medium leading-5 text-[#101828]">{name}</p>
      <p className="text-xs leading-4 text-[#5B6474]">{role}</p>
    </div>
  );
}

export function ActionColumn({ action, tag }: IActionColumn) {
  return (
    <div className="flex items-center gap-2">
      <div
        className="size-2 rounded-full"
        style={{ backgroundColor: CATEGORY_CONFIG[tag] }}
      />
      <p className="text-sm leading-5 text-[#101828]">
        {ACTION_CONFIG[action]}
      </p>
    </div>
  );
}

const CATEGORY_CONFIG: Record<TAuditCategory, string> = {
  sales: "#F5B82E",
  stock: "#175CD3",
  prescription: "#6941C6",
  session: "#8A93A3",
  user: "#E8503D",
  system: "#2FBF86",
};

const ACTION_CONFIG: Record<TAuditAction, string> = {
  sale_completed: "Sale Completed",
  sale_blocked: "Sale Blocked",
  batch_added: "Batch Added",
  prescriprion_entered: "Prescription Entered",
  prescription_verified: "Prescription Verified",
  order_placed: "Order Placed",
  signed_in: "Signed In",
  signed_out: "Signed Out",
  batch_removed: "Batch Removed",
  user_deactivated: "User Deactivated",
  user_activated: "User Activated",
  user_deleted: "User Deleted",
  user_created: "User Created",
  prescription_rejected: "Prescription Rejected",
  scheduled_backup: "Scheduled Backup",
  password_reset: "Password Reset",
};

interface IActionColumn {
  action: TAuditAction;
  tag: TAuditCategory;
}
