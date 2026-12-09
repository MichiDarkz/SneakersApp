import { AxiosError } from 'axios';

export const getApiErrorMessage = (error: unknown): string => {
  const axiosError = error as AxiosError<{ message?: string; errors?: string[] }>;
  const msg = axiosError.response?.data?.message;
  const details = axiosError.response?.data?.errors;

  if (details && details.length > 0) {
    return details.join(' | ');
  }

  if (msg) return msg;
  return 'Ocurrió un error inesperado. Intenta nuevamente.';
};
