import type { ComponentType } from "react";

import { AuditIcon } from "@/components/icons/audit";
import { PointOfSaleIcon } from "@/components/icons/point-of-sale";
import { PrescriptionIcon } from "@/components/icons/prescription";
import { ReportIcon } from "@/components/icons/report";
import { StocksIcons } from "@/components/icons/stocks";
import { UsersIcon } from "@/components/icons/users";
import type { TRoleType } from "@/types/user.type";

interface ISidebarNavItem {
  label: string;
  href: string;
  icon: ComponentType;
  allowedRoles: TRoleType[];
}

export const SIDEBAR_NAV_ITEMS: ISidebarNavItem[] = [
  {
    label: "Point of Sale",
    href: "/point-of-sale",
    icon: PointOfSaleIcon,
    allowedRoles: ["cashier", "pharmacist"],
  },
  {
    label: "Prescription",
    href: "/prescription",
    icon: PrescriptionIcon,
    allowedRoles: ["pharmacist"],
  },
  {
    label: "Stock and alerts",
    href: "/stock-and-alerts",
    icon: StocksIcons,
    allowedRoles: ["store_manager"],
  },
  {
    label: "Daily reports",
    href: "/daily-report",
    icon: ReportIcon,
    allowedRoles: ["store_manager"],
  },
  {
    label: "Audit trial",
    href: "/audit-trial",
    icon: AuditIcon,
    allowedRoles: ["system_admin"],
  },
  {
    label: "Users",
    href: "/users",
    icon: UsersIcon,
    allowedRoles: ["system_admin"],
  },
];

export function getAccessibleSidebarLinks(role?: TRoleType): ISidebarNavItem[] {
  if (!role) return [];
  return SIDEBAR_NAV_ITEMS.filter((item) => item.allowedRoles.includes(role));
}
