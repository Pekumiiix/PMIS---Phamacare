// Responses

import type { TDrugType } from "./batch.type";

export interface IDrug {
  id: string;
  name: string;
  expiryDate: string;
  quantity: number;
  batchNumber: string;
  type: TDrugType;
  reorderAt: number;
}

export interface IGetAlertResponse {
  nearExpiryDrugs: IDrug[];
  lowStocksDrugs: IDrug[];
  expiredDrugs: IDrug[];
}
