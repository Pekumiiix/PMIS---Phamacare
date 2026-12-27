// Models

import type { TDrugType } from "./batch.type";

export type TPrescriptionStatus = "verified" | "pending" | "rejected";

// Payload

export interface ICreatePrescriptionPayload {
  patientName: string;
  patientEmail: string;
  doctorName: string;
  issueDate: string;
  drugs: {
    drugId: string;
    quantity: number;
    dosage: string | undefined;
  }[];
}

export interface IGetPrescriptionByIdPayload {
  prescriptionId: string;
}

export interface IUpdatePrescriptionStatusPayload {
  prescriptionId: string;
  status: Omit<TPrescriptionStatus, "pending">;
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
  createdAt: string;
  status: TPrescriptionStatus;
}

export interface IGetPrescriptionByIdResponse {
  id: string;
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
    capsuleQuantity: number;
    batchNumber: string;
    type: TDrugType;
  }[];
  createdBy: {
    id: string;
    fullName: string;
  };
}

export interface IGetPrescriptionResponse {
  pendingPrescriptions: IPrescription[];
  checkedPrescriptions: IPrescription[];
}
