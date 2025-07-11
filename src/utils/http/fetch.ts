import theme from '@/src/theme';
import { getCid, getToken, setCid, setToken } from '@/src/utils/auth';
import Taro from '@tarojs/taro';

import { BUSINESS_CODE, BUSINESS_MESSAGE, HTTP_CODE, MAIN_MIME } from './constants';
import { getBaseUrl, goLogin, putLog } from './helper';
import interceptors from './interceptors';
import { RequestMethods } from './types';

interceptors.forEach((interceptorItem) => Taro.addInterceptor(interceptorItem));

export const fetchApi = <T>(
  method: RequestMethods,
  url: string,
  data?: any,
  opts?: Recordable
): Promise<API.ApiResponse<T>> => {
  // 处理header
  const token = getToken();
  const cid = getCid();
  const headers: TaroGeneral.IAnyObject = {
    Accept: MAIN_MIME,
    'Content-Type': MAIN_MIME,
    Authorization: token,
    Mscid: cid
  };
  if (!token) {
    delete headers.Authorization;
    delete headers.Mscid;
  }

  // 获取服务url
  const BASE_URL = getBaseUrl(url, opts);

  // 发出请求
  return new Promise((resolve, reject) => {
    Taro.request({
      url: BASE_URL + url,
      method,
      credentials: 'include',
      header: { ...headers, ...opts?.customHeaders },
      data,
      ...opts,
      success: (res) => {
        // http服务异常
        if (res.statusCode !== HTTP_CODE.SUCCESS) {
          Taro.showToast({
            icon: 'none',
            title: BUSINESS_MESSAGE[BUSINESS_CODE.HTTP_ERROR]
          });
          return reject({
            result: BUSINESS_CODE.HTTP_ERROR,
            detail: BUSINESS_MESSAGE[BUSINESS_CODE.HTTP_ERROR]
          });
        }

        // 接口服务异常
        if (res.data.result !== BUSINESS_CODE.SUCCESS) {
          let title = res?.data?.detail || '';
          // 处理异常提示文案
          if (!title) {
            switch (res.data.result) {
              // 权限错误
              case BUSINESS_CODE.AUTHENTICATE:
                title = BUSINESS_MESSAGE[BUSINESS_CODE.AUTHENTICATE];
                break;
              // 后端服务错误
              case BUSINESS_CODE.UNKNOWN_SERVICE_ERROR:
                title = BUSINESS_MESSAGE[BUSINESS_CODE.UNKNOWN_SERVICE_ERROR];
                break;
              default:
                // 后端服务未知问题
                title = BUSINESS_MESSAGE[BUSINESS_CODE.MAINTENANCE];
                break;
            }
          }

          // 处理异常交互
          if (!opts?.customError) {
            // 权限失效交互
            if (res.data.result === BUSINESS_CODE.AUTHENTICATE) {
              setToken('');
              setCid('');
              Taro.showModal({
                title: '提示',
                content: '登录已失效请重新登录',
                showCancel: false,
                confirmText: '去登录',
                confirmColor: theme.brand_primary,
                success() {
                  goLogin();
                }
              });
            } else {
              if (!opts?.notShowMsg) {
                // 通用异常交互
                Taro.showToast({
                  icon: 'none',
                  title
                });
              }
            }
          }

          return reject({
            result: res.data.result,
            detail: title
          });
        }

        // 后端服务成功
        resolve(res.data);
      },
      fail: (err) => {
        // 请求发送错误
        const title = err.errMsg || BUSINESS_MESSAGE[BUSINESS_CODE.UNKNOWN_ERROR];
        putLog('error', 'request', title);
        return reject({
          result: BUSINESS_CODE.UNKNOWN_ERROR,
          detail: BUSINESS_MESSAGE[BUSINESS_CODE.UNKNOWN_ERROR]
        });
      }
    });
  });
};
