import axios, { AxiosInstance, AxiosError } from 'axios';
import {
  SignRequest,
  SignResponse,
  CheckResponse,
  CreateRequest,
  CreateResponse,
  PetRequest,
  PetResponse,
  ColorsRequest,
  ColorsResponse,
  ErrorResponse
} from '../types';

const API_BASE_URL = 'http://localhost:5000';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  private handleError(error: unknown): string {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<ErrorResponse>;
      return axiosError.response?.data?.error || axiosError.message || 'Произошла ошибка при запросе';
    }
    return 'Неизвестная ошибка';
  }

  async sign(data: SignRequest): Promise<SignResponse> {
    try {
      const response = await this.client.post<SignResponse>('/sign', data);
      return response.data;
    } catch (error) {
      throw new Error(this.handleError(error));
    }
  }

  async check(name: string): Promise<CheckResponse> {
    try {
      const response = await this.client.get<CheckResponse>('/check', {
        params: { name }
      });
      return response.data;
    } catch (error) {
      throw new Error(this.handleError(error));
    }
  }

  async create(data: CreateRequest): Promise<CreateResponse> {
    try {
      const response = await this.client.post<CreateResponse>('/create', data);
      return response.data;
    } catch (error) {
      throw new Error(this.handleError(error));
    }
  }

  async addPet(data: PetRequest): Promise<PetResponse> {
    try {
      const response = await this.client.post<PetResponse>('/pet', data);
      return response.data;
    } catch (error) {
      throw new Error(this.handleError(error));
    }
  }

  async addColors(data: ColorsRequest): Promise<ColorsResponse> {
    try {
      const response = await this.client.post<ColorsResponse>('/colors', data);
      return response.data;
    } catch (error) {
      throw new Error(this.handleError(error));
    }
  }
}

export const apiClient = new ApiClient();