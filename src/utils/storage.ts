import Taro from '@tarojs/taro';

/** 环境前缀 */
const EVN_PREFIX = ['development', 'staging'].includes(process.env.TARO_APP_ENV) ? 'development' : 'production';

/** 全局本地缓存key枚举, 必须先声明再使用 */
export enum StorageKeys {
  Token = 'authorized-token',
  Cid = 'authorized-cid',
  TenantId = 'authorized-tenantId',
  Lang = 'lang-config',
  AppFirst = 'app-first',
  SearchClient = 'search-client',
  SearchClue = 'search-clue'
}

/** 设置全局本地长缓存 */
export const setStorage = <T = any>(
  key: ToUnion<typeof StorageKeys>,
  value: T,
  callback?: (value: T) => void
): Promise<T> => {
  return new Promise((resolve, reject) => {
    if (!Object.values(StorageKeys).includes(key as StorageKeys)) {
      return reject();
    }
    Taro.setStorage({
      key: `${EVN_PREFIX}-${key}`,
      data: JSON.stringify(value),
      success: () => {
        callback?.(value);
        resolve(value);
      },
      fail: () => {
        reject();
      }
    });
  });
};

/** 获取全局本地长缓存 */
export const getStorage = <T = any>(
  key: ToUnion<typeof StorageKeys>,
  callback?: (value: any) => void
): Promise<T | null> => {
  return new Promise((resolve) => {
    Taro.getStorage({
      key: `${EVN_PREFIX}-${key}`,
      success: (res) => {
        const result = res.data != null ? JSON.parse(res.data) : null;
        callback?.(result);
        resolve(result);
      },
      fail: () => {
        resolve(null);
      }
    });
  });
};

/** 删除全局本地长缓存 */
export const removeStorage = (key: ToUnion<typeof StorageKeys>) => {
  Taro.removeStorage({
    key: `${EVN_PREFIX}-${key}`
  });
};

/** 清除全部全局本地长缓存 */
export const clearStorage = () => {
  Taro.clearStorage();
};
