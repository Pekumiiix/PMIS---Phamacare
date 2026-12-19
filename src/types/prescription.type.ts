// Payload

export interface ICreatePrescriptionPayload {
  patientName: string;
  patientEmail: string;
  drugs: {
    id: string;
    quantity: number;
    dosage: string | undefined;
  };
}

export interface IGetPrescriptionByIdPayload {
  prescriptionId: string;
}

// Responses

export interface IPrescription {
  id: string;
  patientName: string;
  drugs: {
    id: string;
    name: string;
    quantity: number;
  }[];
}

export interface IGetPrescriptionByIdResponse {
  patientName: string;
  patientEmail: string;
  doctorName: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  drugs: {
    id: string;
    quantity: number;
    dosage: string | undefined;
    expiryDate: string;
    name: string;
  };
  createdBy: {
    id: string;
    fullName: string;
  };
}

export interface IGetPrescriptionResponse {
  pendingPrescriptions: IPrescription[];
  checkedPrescriptions: IPrescription[];
}
