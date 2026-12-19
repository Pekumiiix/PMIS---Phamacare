// Models

export type TRoleType =
  "pharmacist" | "cahsier" | "system_admin" | "store_manager";

// Payloads

export interface IRemoveUserPayload {
  userId: string;
}

export interface IResetPasswordPayload {
  userId: string;
  newPassword: string;
  signUserOut: boolean | undefined;
}

export interface IUpdateProfilePayload {
  userId: string;
  isActive: boolean;
}

// Responses

export interface IGetUsersResponse {
  users: {
    id: string;
    username: string;
    fullname: string;
    role: TRoleType;
    initials: string;
    isActive: boolean;
    updatedAt: string;
    createdAt: string;
  }[];
}
