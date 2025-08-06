import { TARO_APP_ENV } from '@/constants/application';

/** 客户端环境 */
const CLIENT_ENV = process.env.TARO_ENV;
/** App环境 */
// const APP_ENV = process.env.TARO_APP_ENV;
const APP_ENV = TARO_APP_ENV;

/** 是否是H5 */
export const isH5 = () => {
  return CLIENT_ENV === 'h5';
};

/** 是否是小程序 */
export const isMini = () => {
  return ['weapp', 'tt'].includes(CLIENT_ENV);
};

/** 是否是开发环境 */
export const isDev = () => {
  return ['development', 'staging'].includes(APP_ENV);
};

/** 是否是生产环境 */
export const isProd = () => {
  return ['production'].includes(APP_ENV);
};

export const is = (val: unknown, type: string) => {
  return Object.prototype.toString.call(val) === `[object ${type}]`;
};

export const isDef = <T = unknown>(val?: T): val is T => {
  return typeof val !== 'undefined';
};

export const isUnDef = <T = unknown>(val?: T): val is T => {
  return !isDef(val);
};

export const isObject = (val: any): val is Record<any, any> => {
  return val !== null && is(val, 'Object');
};

export const isArray = (val: any): val is Array<any> => {
  return val && Array.isArray(val);
};

export const isString = (val: unknown): val is string => {
  return is(val, 'String');
};

export const isEmpty = <T = unknown>(val: T) => {
  if (isArray(val) || isString(val)) {
    return val.length === 0;
  }

  if (val instanceof Map || val instanceof Set) {
    return val.size === 0;
  }

  if (isObject(val)) {
    return Object.keys(val).length === 0;
  }

  return false;
};

export const isDate = (val: unknown): val is Date => {
  return is(val, 'Date');
};

export const isNull = (val: unknown): val is null => {
  return val === null;
};
