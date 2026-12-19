import type { IGetAlertResponse } from "@/types/alert.type";
import type { IApiResponse } from "@/types/api.type";
import { apiClient } from "@/utils/api-utils";

class AlertService {
  getAlert() {
    return apiClient<IApiResponse<IGetAlertResponse>>("get", "/alert");
  }
}

export const alertService = new AlertService();
