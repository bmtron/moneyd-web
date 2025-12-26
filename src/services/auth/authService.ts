import axios from 'axios';

import {
  API_ENDPOINT_URL_DEBUG,
  API_ENDPOINT_URL_PROD,
  API_KEY,
} from '../../utils/global/constants';
import { get, post, type ApiResult } from '../api';

const API_URL = import.meta.env.DEV ? API_ENDPOINT_URL_DEBUG : API_ENDPOINT_URL_PROD;

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegistrationCredentials {
  email: string;
  username: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    email: string;
    username: string;
  };
}

export interface RegistrationResponse {
  email: string;
  username: string;
  date_created: string;
}

class AuthService {
  private token: string | null = localStorage.getItem('token');

  async login(credentials: LoginCredentials): Promise<ApiResult<AuthResponse>> {
    try {
      const response = await post<AuthResponse>('/auth/login', JSON.stringify(credentials));
      if (response.data !== null) {
        const { token, user } = response.data;
        this.setToken(token);
      }
      return response;
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new Error(`Login failed: ${error.message}`);
      }
      throw new Error('Login failed.');
    }
  }

  async register(credentials: RegistrationCredentials): Promise<ApiResult<RegistrationResponse>> {
    try {
      const response = await post<RegistrationResponse>('/api/users', JSON.stringify(credentials));
      return response;
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new Error(`Registration failed: ${error.message}`);
      }
      throw new Error('Registration failed');
    }
  }

  async getUserInfo(): Promise<ApiResult<AuthResponse['user']>> {
    try {
      const response = await get<AuthResponse['user']>('/auth/me');
      return response;
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new Error(`Failed to fetch user info: ${error.message}`);
      }
      throw new Error('Failed to fetch user info');
    }
  }

  logout(): void {
    localStorage.removeItem('token');
    this.token = null;
  }

  setToken(token: string): void {
    localStorage.setItem('token', token);
    this.token = token;
  }

  getToken(): string | null {
    return this.token;
  }

  isAuthenticated(): boolean {
    return !!this.token;
  }
}

export const authService = new AuthService();
