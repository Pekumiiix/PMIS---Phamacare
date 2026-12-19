import { useMutation, useQueryClient } from "@tanstack/react-query";

import { saleService } from "@/services/sale.service";
import type { ICreateSalePayload } from "@/types/sale.type";

export function useCreateSale() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ICreateSalePayload) =>
      saleService.createSales(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["audit-logs"] });
    },
  });
}
