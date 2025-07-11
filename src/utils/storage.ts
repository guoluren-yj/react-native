import Taro from '@tarojs/taro';

/** 环境前缀 */
const EVN_PREFIX = ['development', 'staging'].includes(process.env.TARO_APP_ENV) ? 'development' : 'production';

/** 全局本地缓存key枚举, 必须先声明再使用 */
export enum StorageKeys {
  Token = 'authorized-token',
  Cid = 'authorized-cid',
  Lang = 'lang-config'
}

/** 设置全局本地长缓存 */
export const setStorage = (key: ToUnion<typeof StorageKeys>, value: any) => {
  if (!Object.values(StorageKeys).includes(key as StorageKeys)) {
    return;
  }
  Taro.setStorageSync(`${EVN_PREFIX}-${key}`, JSON.stringify(value));
};

/** 获取全局本地长缓存 */
export const getStorage = (key: ToUnion<typeof StorageKeys>) => {
  return Taro.getStorageSync(`${EVN_PREFIX}-${key}`) ? JSON.parse(Taro.getStorageSync(`${EVN_PREFIX}-${key}`)) : null;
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
