import type { TDrugType } from "./batch.type";

// Models

export type TDrugCondtion = "safe" | "sell_first" | "expired";

export interface IDrug {
  id: string;
  name: string;
  expiryDate: string;
  quantity: number;
  batchNumber: string;
  type: TDrugType;
  reorderAt: number;
  pricePerUnit: number;
  condition: TDrugCondtion;
}

// Payloads

export interface IGetAllDrugsPayload {
  page: number | undefined;
}

export interface ISearchDrugPayload extends IGetAllDrugsPayload {
  query: string;
}

// Responses

export interface IGetAllDrugsResponse {
  drugs: IDrug[];
}
