export interface IApiResponse<T> {
  data: T;
}

export type TDefaultApiResponse = IApiResponse<{ message: string }>;
