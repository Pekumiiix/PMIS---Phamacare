// Models

export type TRoleType =
  "pharmacist" | "cashier" | "system_admin" | "store_manager";

// Payloads

export interface ICreateUserPayload {
  fullName: string;
  username: string;
  role: TRoleType;
  password: string;
}

export interface IRemoveUserPayload {
  userId: string;
}

export interface IResetPasswordPayload {
  userId: string;
  newPassword: string;
  signUserOut: boolean | undefined;
  confirmPassword: string;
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
    fullName: string;
    role: TRoleType;
    initials: string;
    isActive: boolean;
    updatedAt: string;
    createdAt: string;
    lastLoginAt: string | null;
  }[];
}
