import { useNavigate } from "react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { accountService } from "@/services/account.service";
import { authService } from "@/services/auth.service";

export function useSignOut() {
  const queryClient = useQueryClient();

  const navigate = useNavigate();

  return useMutation({
    mutationFn: () => accountService.signOut(),
    onSuccess: () => {
      authService.removeToken();

      queryClient.invalidateQueries({ queryKey: ["auth"] });

      navigate("/sign-in", { replace: true });
    },
  });
}

export function useCurrentUser() {
  return useQuery({
    queryKey: ["auth"],
    queryFn: () => accountService.currentUser(),
  });
}
