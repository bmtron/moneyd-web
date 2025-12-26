import axios from 'axios';

import { API_ENDPOINT_URL_DEBUG, API_ENDPOINT_URL_PROD, API_KEY } from '../utils/global/constants';

const API_URL = import.meta.env.DEV ? API_ENDPOINT_URL_DEBUG : API_ENDPOINT_URL_PROD;

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'X-API-Key': API_KEY,
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    // eslint-disable-next-line no-param-reassign
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export interface ApiResult<T> {
  error: string | null;
  success: boolean;
  data: T | null;
}
export async function post<T>(url: string, body: string): Promise<ApiResult<T>> {
  try {
    const api_result = await api.post<T>(url, body);
    console.log(body);
    return {
      error: null,
      success: true,
      data: api_result.data,
    };
  } catch (error: unknown) {
    if (error instanceof Error) {
      return {
        error: error.message,
        success: false,
        data: null,
      };
    }
    return {
      error: 'Error fetching data',
      success: false,
      data: null,
    };
  }
}

export async function get<T>(url: string): Promise<ApiResult<T>> {
  try {
    const api_result = await api.get<T>(url);
    return {
      error: null,
      success: true,
      data: api_result.data,
    };
  } catch (error: unknown) {
    if (error instanceof Error) {
      return {
        error: error.message,
        success: false,
        data: null,
      };
    }
    return {
      error: 'Error fetching data',
      success: false,
      data: null,
    };
  }
}
