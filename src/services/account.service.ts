import type { TDefaultApiResponse } from "@/types/api.type";
import { apiClient } from "@/utils/api-utils";

class AccountService {
  signOut() {
    return apiClient<TDefaultApiResponse>("post", "/account/sign-out");
  }
}

export const accountService = new AccountService();
