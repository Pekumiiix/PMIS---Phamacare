// Responses

import type { TDrugType } from "./batch.type";
import type { TRoleType } from "./user.type";

export interface IGetReportResponse {
  takings: number;
  yesterdayTakings: number | null;
  percentageChange: number | null;
  salesCount: number;
  itemsSoldCount: number;
  pomSalesCount: number;
  blockedExpiredCounts: number;
  salesByHour: {
    hour: number;
    takings: number;
    salesCount: number;
  }[];
  topSellers: {
    name: string;
    type: TDrugType;
    units: number;
    takings: number;
  }[];
  byStaffMember: {
    id: string;
    name: string;
    role: TRoleType;
    salesCount: number;
    takings: number;
  }[];
}
