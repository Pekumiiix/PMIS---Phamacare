import { useLocation, useNavigate } from "react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { authService } from "@/services/auth.service";
import type { ISignInPayload } from "@/types/auth.type";

export function useSignIn() {
  const queryClient = useQueryClient();
  const location = useLocation();

  const navigate = useNavigate();

  const from = location.state?.from?.pathname || "/point-of-sale";

  return useMutation({
    mutationFn: (payload: ISignInPayload) => authService.signIn(payload),
    onSuccess: (response) => {
      authService.setToken(response.data.token);

      queryClient.setQueryData(["auth"], {
        data: {
          user: response.data.user,
        },
      });

      navigate(from, { replace: true });
    },
  });
}
