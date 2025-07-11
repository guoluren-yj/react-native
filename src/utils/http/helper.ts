import Taro from '@tarojs/taro';

import { CustomService, SERVICE_DOMAIN, ServiceUrl } from './constants';
import { getCurrentPageUrl } from './utils';

// 计算url地址
export const getBaseUrl = (url?: string, opts?: Recordable) => {
  let BASE_URL = '';
  if (opts?.customService) {
    if (opts.customService === true) {
      BASE_URL = '';
    } else {
      const key = opts.customService + (['development', 'staging'].includes(process.env.TARO_APP_ENV) ? 'Pre' : '');
      BASE_URL = `${CustomService[key]}`;
    }
  } else if (opts?.pickService) {
    BASE_URL = SERVICE_DOMAIN + ServiceUrl[opts.pickService];
  } else {
    BASE_URL = SERVICE_DOMAIN + ServiceUrl.Base;
  }
  return BASE_URL;
};

/**
 * 日志上报
 * @param name
 * @param action
 * @param info
 */
export const putLog = (name: string, action: string, info: any) => {
  console.info('====log====', name, action, info);
  // try {
  //   let deviceInfo = Taro.getSystemInfoSync(); // 这替换成 taro的
  //   var device = JSON.stringify(deviceInfo);
  // } catch (err) {
  //   console.error('not support getSystemInfoSync api', err.message);
  // }
  // let time = Tools.formatTime(new Date(), true);
  // 日志自动上报
  // fundebug.notify(name, action, info || '');
  // fundebug.notifyError(info || '', { name, action, device, time })
};

// 跳转首页
export const goLogin = (jump = '', skipRegister = false) => {
  let path = getCurrentPageUrl();
  if (!path?.includes('login')) {
    Taro.reLaunch({
      url: `/pages/account/login/login?${jump ? 'jump=' + encodeURIComponent(jump) : ''}&register=${skipRegister ? '1' : '0'}`
    });
  }
};
