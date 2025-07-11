import { fetchApi } from './fetch';

export { fetchApi };

export const get = <T>(url: string, data?: any, opts?: Recordable) => {
  return fetchApi<T>('GET', url, data, opts);
};

export const post = <T>(url: string, data?: any, opts?: Recordable) => {
  return fetchApi<T>('POST', url, data, opts);
};
