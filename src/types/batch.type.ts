// Models

export type TDrugType = "pom" | "otc";

// Payloads

export interface ICreateBatchPayload {
  name: string;
  type: TDrugType;
  batchNumber: string;
  supplier: string;
  fromOrder: string | undefined;
  expiryDate: string;
  quantity: number;
  capsuleQuantity: number;
  reorderAt: number;
  pricePerUnit: number;
}

export interface IRemoveBatchPayload {
  batchId: string;
}
