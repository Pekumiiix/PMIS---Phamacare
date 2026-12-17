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
    role: string;
    initials: string;
    isActive: boolean;
    updatedAt: string;
    createdAt: string;
  }[];
}
