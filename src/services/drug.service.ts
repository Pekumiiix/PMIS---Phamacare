import type { IApiResponse } from "@/types/api.type";
import type {
  IGetAllDrugsPayload,
  IGetAllDrugsResponse,
  ISearchDrugPayload,
} from "@/types/drug.type";
import { apiClient } from "@/utils/api-utils";

class DrugService {
  getAllDrugs(payload: IGetAllDrugsPayload) {
    return apiClient<IApiResponse<IGetAllDrugsResponse>>(
      "get",
      "/drug",
      payload,
    );
  }

  searchDrugs(payload: ISearchDrugPayload) {
    return apiClient<IApiResponse<IGetAllDrugsResponse>>(
      "get",
      "/drug/search",
      payload,
    );
  }
}

export const drugService = new DrugService();
