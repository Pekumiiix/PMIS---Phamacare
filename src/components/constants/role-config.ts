import type { TRoleType } from "@/types/user.type";

export const ROLE_CONFIG: Record<TRoleType, string> = {
  cashier: "Cashier",
  pharmacist: "Pharmacist",
  system_admin: "System admin",
  store_manager: "Store Manager",
};
