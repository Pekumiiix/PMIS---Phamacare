import { useQuery } from "@tanstack/react-query";

import { alertService } from "@/services/alert.service";

export function useGetAlert() {
  return useQuery({
    queryKey: ["alert"],
    queryFn: () => alertService.getAlert(),
  });
}
