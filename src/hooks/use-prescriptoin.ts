import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { prescriptionService } from "@/services/presricption.service";
import type {
  ICreatePrescriptionPayload,
  IGetPrescriptionByIdPayload,
  IUpdatePrescriptionStatusPayload,
} from "@/types/prescription.type";

export function useGetPrescriptions() {
  return useQuery({
    queryKey: ["prescriptions"],
    queryFn: () => prescriptionService.getPrescriptions(),
  });
}

export function useCreatePrescription() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ICreatePrescriptionPayload) =>
      prescriptionService.createPrescription(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["prescriptions"] });
    },
  });
}

export function useGetPrescriptionById(payload: IGetPrescriptionByIdPayload) {
  return useQuery({
    queryKey: ["prescriptions", payload.prescriptionId],
    queryFn: () => prescriptionService.getPrescriptionById(payload),
    enabled: payload.prescriptionId.trim() !== "",
  });
}

export function useUpdatePrescriptionStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: IUpdatePrescriptionStatusPayload) =>
      prescriptionService.updatePrescriptionStatus(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["prescriptions"] });
    },
  });
}
