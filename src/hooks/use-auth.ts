import { useNavigate } from "react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { authService } from "@/services/auth.service";
import type { ISignInPayload } from "@/types/auth.type";

export function useSignIn() {
  const queryClient = useQueryClient();

  const navigate = useNavigate();

  return useMutation({
    mutationFn: (payload: ISignInPayload) => authService.signIn(payload),
    onSuccess: (response) => {
      authService.setToken(response.data.token);

      queryClient.invalidateQueries({ queryKey: ["auth"] });

      navigate("/point-of-sale", { replace: true });
    },
  });
}
