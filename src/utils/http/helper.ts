import Taro from '@tarojs/taro';

import { CustomService, CustomServiceKeys, SERVICE_DOMAIN } from './constants';
import { getCurrentPageUrl } from './utils';

/** 组合完整服务前段url地址(host + 服务名) */
export const getBaseUrl = (url?: string, opts?: Recordable & { customService?: CustomServiceKeys }) => {
  let baseUrl = '';
  if (opts?.customService) {
    baseUrl = SERVICE_DOMAIN + CustomService[opts.customService];
  } else {
    baseUrl = SERVICE_DOMAIN + CustomService.Roster;
  }
  return baseUrl;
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
      url: `/pages/user/account/login/index?${jump ? 'jump=' + encodeURIComponent(jump) : ''}&register=${skipRegister ? '1' : '0'}`
    });
  }
};
