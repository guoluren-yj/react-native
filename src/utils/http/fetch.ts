import Taro from '@tarojs/taro';

import { getCid, getFirst, getTenantId, getToken } from '@/utils/auth';
import { getCurrentTimezone } from '@/utils/date-util';
import { loginAuthInvalid } from '@/utils/hooks/use-login/helper';
import { LangEnum, getCurrentLang } from '@/utils/i18n';

import { BusinessCode, BusinessMessage, HttpCode, HttpMethods, MAIN_MIME } from './constants';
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
    tenantId: tenantId,
    lang: getCurrentLang() ?? LangEnum.zh_CN,
    'x-timezone': getCurrentTimezone()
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
    Taro.request({
      url: Full_URL,
      method,
      credentials: 'include',
      header: { ...headers, ...opts?.customHeaders },
      data,
      ...opts,
      success: (res) => {
        // http服务异常
        if (res.statusCode !== HttpCode.Success) {
          setTimeout(() => {
            Taro.showToast({
              mask: true,
              icon: 'none',
              title: BusinessMessage.HttpFail
            });
          }, 500);
          return reject({
            result: BusinessCode.HttpFail,
            detail: BusinessMessage.HttpFail,
            errorCode: null
          });
        }

        // 接口服务异常
        if (res?.data?.result !== BusinessCode.Success) {
          const errorMsg = res?.data?.detail || BusinessMessage.DefaultFail;

          // 处理异常交互
          if (!opts?.customError) {
            // 权限失效交互
            if (res.data.result === BusinessCode.Authenticate) {
              if (getFirst() && getToken()) {
                loginAuthInvalid();
              }
            } else {
              // 通用异常交互
              setTimeout(() => {
                Taro.showToast({
                  icon: 'none',
                  title: errorMsg,
                  mask: true
                });
              }, 500);
            }
          }

          return reject({
            result: res.data.result,
            detail: errorMsg,
            errorCode: res?.data?.errorCode
          });
        }

        // 接口服务成功
        resolve(res.data);
      },
      fail: (err) => {
        // http请求发送失败
        setTimeout(() => {
          Taro.showToast({
            icon: 'none',
            title: BusinessMessage.HttpFail,
            mask: true
          });
        }, 500);
        // 上报日志
        putLog('error', 'request', `接口地址：${Full_URL}, 错误信息：${err.errMsg || ''}`);
        return reject({
          result: BusinessCode.HttpFail,
          detail: BusinessMessage.HttpFail,
          errorCode: null
        });
      }
    });
  });
};
