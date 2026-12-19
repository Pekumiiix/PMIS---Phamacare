// Models

export interface IUser {
  id: string;
  fullname: string;
  role: TRoleType;
  initials: string;
  updatedAt: string;
  createdAt: string;
}

// Payloads

import type { TRoleType } from "./user.type";

export interface ISignInPayload {
  username: string;
  password: string;
}

//Responses

export interface ISignInResponse {
  user: IUser;
  token: string;
}

export interface ISignOutResponse {
  message: string;
}
