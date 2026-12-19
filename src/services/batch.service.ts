import type { TDefaultApiResponse } from "@/types/api.type";
import type {
  ICreateBatchPayload,
  IRemoveBatchPayload,
} from "@/types/batch.type";
import { apiClient } from "@/utils/api-utils";

class BatchService {
  createBatch(payload: ICreateBatchPayload) {
    return apiClient<TDefaultApiResponse>("post", "/batch", payload);
  }

  removeBatch(payload: IRemoveBatchPayload) {
    return apiClient<TDefaultApiResponse>(
      "delete",
      `/batch/${payload.batchId}`,
    );
  }
}

export const batchService = new BatchService();
