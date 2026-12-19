import type { IApiResponse, TDefaultApiResponse } from "@/types/api.type";
import type { IUser } from "@/types/auth.type";
import { apiClient } from "@/utils/api-utils";

class AccountService {
  signOut() {
    return apiClient<TDefaultApiResponse>("post", "/account/sign-out");
  }

  currentUser() {
    return apiClient<IApiResponse<IUser>>("get", "/account");
  }
}

export const accountService = new AccountService();
