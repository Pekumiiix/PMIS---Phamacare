import type { IApiResponse } from "@/types/api.type";
import type { ISignInPayload, ISignInResponse } from "@/types/auth.type";
import { apiClient } from "@/utils/api-utils";

class AuthService {
  signIn(payload: ISignInPayload) {
    return apiClient<IApiResponse<ISignInResponse>>(
      "post",
      "/auth/sign-in",
      payload,
    );
  }

  setToken(token: string) {
    localStorage.setItem("auth_token", token);
  }

  getToken() {
    return localStorage.getItem("auth_token");
  }

  removeToken() {
    localStorage.removeItem("auth_token");
  }
}

export const authService = new AuthService();
