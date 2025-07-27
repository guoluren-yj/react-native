import { fetchApi } from './fetch';
import { FetchOpts } from './type';

export const get = <T = any>(url: string, data?: any, opts?: FetchOpts) => {
  return fetchApi<T>('GET', url, data, opts);
};

export const post = <T = any>(url: string, data?: any, opts?: FetchOpts) => {
  return fetchApi<T>('POST', url, data, opts);
};

export default fetchApi;
