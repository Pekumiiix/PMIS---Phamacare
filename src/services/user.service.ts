import type { IApiResponse, TDefaultApiResponse } from "@/types/api.type";
import type {
  ICreateUserPayload,
  IGetUsersResponse,
  IRemoveUserPayload,
  IResetPasswordPayload,
  IUpdateProfilePayload,
} from "@/types/user.type";
import { apiClient } from "@/utils/api-utils";

class UserService {
  getUsers() {
    return apiClient<IApiResponse<IGetUsersResponse>>("get", "/users");
  }

  createUser(payload: ICreateUserPayload) {
    return apiClient<TDefaultApiResponse>("post", "/users", payload);
  }

  removeUser(payload: IRemoveUserPayload) {
    return apiClient<TDefaultApiResponse>("delete", `/users/${payload.userId}`);
  }

  resetPassword(payload: IResetPasswordPayload) {
    const { userId, ...rest } = payload;

    return apiClient<TDefaultApiResponse>(
      "post",
      `/users/${userId}/reset-password`,
      rest,
    );
  }

  updateProfile(payload: IUpdateProfilePayload) {
    const { userId, ...rest } = payload;

    return apiClient<TDefaultApiResponse>("patch", `/users/${userId}`, rest);
  }
}

export const userService = new UserService();
