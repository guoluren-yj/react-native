import Taro from '@tarojs/taro';

import { getCid, getFirst, getTenantId, getToken } from '@/utils/auth';
import { loginAuthInvalid } from '@/utils/hooks/use-login/helper';

import { BUSINESS_CODE, BUSINESS_MESSAGE, HTTP_CODE, HttpMethods, MAIN_MIME } from './constants';
import { getUrl, putLog } from './helper';
import { FetchOpts } from './type';

// import interceptors from './interceptors';

// interceptors.forEach((interceptorItem) => Taro.addInterceptor(interceptorItem));

export const fetchApi = <T = any>(
  method: ToUnion<typeof HttpMethods>,
  url: string,
  data?: any,
  opts?: FetchOpts
): Promise<API.ApiResponse<T>> => {
  // 处理header
  const token = getToken();
  const cid = getCid();
  const tenantId = getTenantId();

  const headers: TaroGeneral.IAnyObject = {
    Accept: MAIN_MIME,
    'Content-Type': MAIN_MIME,
    Authorization: token,
    Mscid: cid,
    tenantId: tenantId
  };
  if (!token) {
    delete headers.Authorization;
  }

  if (!cid) {
    delete headers.Mscid;
  }

  if (!tenantId) {
    delete headers.tenantId;
  }

  // 获取服务url
  const Full_URL = getUrl(url, opts);

  // 发出请求
  return new Promise((resolve, reject) => {
    if (!getToken()) {
      putLog('error', 'request', `接口地址：${Full_URL}, 错误信息：用户未登录`);
      return reject({
        result: BUSINESS_CODE.AUTHENTICATE,
        detail: BUSINESS_MESSAGE[BUSINESS_CODE.AUTHENTICATE]
      });
    }
    Taro.request({
      url: Full_URL,
      method,
      credentials: 'include',
      header: { ...headers, ...opts?.customHeaders },
      data,
      ...opts,
      success: (res) => {
        // http服务异常
        if (res.statusCode !== HTTP_CODE.SUCCESS) {
          setTimeout(() => {
            Taro.showToast({
              mask: true,
              icon: 'none',
              title: BUSINESS_MESSAGE[BUSINESS_CODE.HTTP_ERROR]
            });
          }, 500);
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
              if (getFirst() && getToken()) {
                loginAuthInvalid();
              }
            } else {
              if (!opts?.notShowMsg) {
                // 通用异常交互
                setTimeout(() => {
                  Taro.showToast({
                    icon: 'none',
                    title
                  });
                }, 500);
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
        putLog('error', 'request', `接口地址：${Full_URL}, 错误信息：${title}`);
        return reject({
          result: BUSINESS_CODE.UNKNOWN_ERROR,
          detail: BUSINESS_MESSAGE[BUSINESS_CODE.UNKNOWN_ERROR]
        });
      }
    });
  });
};
