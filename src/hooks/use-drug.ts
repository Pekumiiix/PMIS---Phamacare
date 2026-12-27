import { useQuery } from "@tanstack/react-query";

import { drugService } from "@/services/drug.service";
import type {
  IGetAllDrugsPayload,
  ISearchDrugPayload,
} from "@/types/drug.type";

export function useGetAllDrugs(payload: IGetAllDrugsPayload) {
  return useQuery({
    queryFn: () => drugService.getAllDrugs(payload),
    queryKey: ["drugs"],
  });
}

export function useSearchDrugs(payload: ISearchDrugPayload) {
  return useQuery({
    queryFn: () => drugService.searchDrugs(payload),
    queryKey: ["drugs", payload],
    enabled: payload.query.trim() !== "",
  });
}
