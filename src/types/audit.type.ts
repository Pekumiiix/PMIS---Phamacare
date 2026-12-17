// Payloads

export interface IGetAuditLogsPayload {
  page: number | undefined;
}

// Responses

export interface IGetAuditLogsResponse {
  logId: string;
  action: string;
  details: string;
  category: string;
  createdAt: string;
  updatedAt: string;
  user: {
    id: string;
    fullname: string;
    role: string;
  };
}
