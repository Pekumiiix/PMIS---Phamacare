// Payloads

export interface ISignInPayload {
  username: string;
  password: string;
}

//Responses

export interface ISignInResponse {
  user: {
    id: string;
    fullname: string;
    role: string;
    initials: string;
    updatedAt: string;
    createdAt: string;
  };
  token: string;
}

export interface ISignOutResponse {
  message: string;
}
