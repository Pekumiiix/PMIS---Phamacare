import type { ICreateSalePayload } from "@/types/sale.type";
import { apiClient } from "@/utils/api-utils";

class SaleService {
  createSales(payload: ICreateSalePayload) {
    return apiClient("post", "/sale", payload);
  }
}

export const saleService = new SaleService();
