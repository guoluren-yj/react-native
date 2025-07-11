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
export const setStorage = async (
  key: ToUnion<typeof StorageKeys>,
  value: Recordable,
  callback?: (value: Recordable) => void
) => {
  if (!Object.values(StorageKeys).includes(key as StorageKeys)) {
    return Promise.reject();
  }
  const res = await Taro.setStorage({
    key: `${EVN_PREFIX}-${key}`,
    data: JSON.stringify(value)
  });
  if (res.errMsg) {
    return Promise.reject(res.errMsg);
  } else {
    callback?.(value);
    return Promise.resolve(value);
  }
};

/** 获取全局本地长缓存 */
export const getStorage = async (key: ToUnion<typeof StorageKeys>, callback?: (value: Recordable) => void) => {
  const res: any = await Taro.getStorage({
    key: `${EVN_PREFIX}-${key}`
  });
  if (res.errMsg) {
    return Promise.reject(res.errMsg);
  } else {
    const result = res.data ? JSON.parse(res.data) : null;
    callback?.(result);
    return Promise.resolve(result);
  }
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
