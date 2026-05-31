export interface User {
  name: string;
  surname?: string;
  pets: string[];
  colors: string[];
}

export interface SignResponse {
  name: string;
  orderNumber: number;
}

export interface CheckResponse {
  exists: boolean;
  orderNumber?: number;
  message: string;
}

export interface CreateRequest {
  name: string;
  surname: string;
}

export interface CreateResponse {
  name: string;
  surname: string;
  orderNumber: number;
  message: string;
}

export interface PetRequest {
  orderNumber: number;
  petName: string;
}

export interface PetResponse {
  orderNumber: number;
  name: string;
  pets: string[];
  message: string;
}

export interface ColorsRequest {
  orderNumber: number;
  colors: string[];
}

export interface ColorsResponse {
  orderNumber: number;
  name: string;
  colors: string[];
  message: string;
}

export interface ErrorResponse {
  error: string;
}