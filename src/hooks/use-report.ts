import { useQuery } from "@tanstack/react-query";

import { reportService } from "@/services/report.service";

export function useGetReport() {
  return useQuery({
    queryKey: ["report"],
    queryFn: () => reportService.getReport(),
  });
}
