import type { IDrug } from "./drug.type";

// Responses

export interface IGetAlertResponse {
  nearExpiryDrugs: IDrug[];
  lowStockDrugs: IDrug[];
  expiredDrugs: IDrug[];
}
