// Models

type TPaymentMethod = "cash" | "card" | "insurance";

// Payloads

export interface ICreateSalePayload {
  drugs: {
    drugId: string;
    quantity: number;
  }[];
  prescriptionId: string | null;
  paymentMethod: TPaymentMethod;
}

// Responses

export interface ICreateSaleResponse {
  message: string;
  data: {
    createdAt: string;
    updatedAt: string;
    userId: string;
    totalAmount: number;
    prescriptionId: string | null;
    paymentMethod: TPaymentMethod;
    id: string;
  };
}
