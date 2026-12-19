import type { IApiResponse, TDefaultApiResponse } from "@/types/api.type";
import type {
  ICreatePrescriptionPayload,
  IGetPrescriptionByIdPayload,
  IGetPrescriptionByIdResponse,
  IGetPrescriptionResponse,
} from "@/types/prescription.type";
import { apiClient } from "@/utils/api-utils";

class PrescriptionService {
  getPrescriptions() {
    return apiClient<IApiResponse<IGetPrescriptionResponse>>(
      "get",
      "/prescription",
    );
  }

  createPrescription(payload: ICreatePrescriptionPayload) {
    return apiClient<TDefaultApiResponse>("post", "/prescription", payload);
  }

  getPrescriptionById(payload: IGetPrescriptionByIdPayload) {
    return apiClient<IApiResponse<IGetPrescriptionByIdResponse>>(
      "get",
      `/prescription/${payload.prescriptionId}`,
    );
  }

  updatePrescriptionStatus(payload: IGetPrescriptionByIdPayload) {
    return apiClient<TDefaultApiResponse>(
      "patch",
      `/prescription/${payload.prescriptionId}`,
    );
  }
}

export const prescriptionService = new PrescriptionService();
