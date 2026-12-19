import { useMutation } from "@tanstack/react-query";

import { batchService } from "@/services/batch.service";
import type {
  ICreateBatchPayload,
  IRemoveBatchPayload,
} from "@/types/batch.type";

export function useCreateBatch() {
  return useMutation({
    mutationFn: (payload: ICreateBatchPayload) =>
      batchService.createBatch(payload),
  });
}

export function useRemoveBatch() {
  return useMutation({
    mutationFn: (payload: IRemoveBatchPayload) =>
      batchService.removeBatch(payload),
  });
}
