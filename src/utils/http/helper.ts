import Taro from '@tarojs/taro';

import { CustomHost, CustomService, SERVICE_DOMAIN } from './constants';
import { FetchOpts } from './type';
import { getCurrentPageUrl } from './utils';

/** 组合完整服务地址(host + 服务名) */
export const getUrl = (url?: string, opts?: FetchOpts) => {
  let baseUrl = '';
  // 处理域名
  if (opts?.customHost) {
    baseUrl = CustomHost[opts.customHost];
  } else {
    baseUrl = SERVICE_DOMAIN;
  }
  // 处理路径
  if (opts?.customService) {
    baseUrl = baseUrl + CustomService[opts.customService];
  } else {
    baseUrl = baseUrl + CustomService.Crm;
  }
  return baseUrl + url;
};

/**
 * 日志上报
 * @param name
 * @param action
 * @param info
 */
export const putLog = (name: string, action: string, info: any) => {
  console.info('错误日志 =============>', name, action, info);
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
