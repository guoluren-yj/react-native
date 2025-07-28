import Taro from '@tarojs/taro';

import { store } from '@/store';
import { resetUserInfo } from '@/store/reducer/user';
import { mergeTheme } from '@/theme';
import { setCid, setTenantId, setToken } from '@/utils/auth';
import { getCurrentPageUrl } from '@/utils/tools';

/**
 * 跳转登录
 * @param loginRedirect 登陆后需要重定向的地址
 */
export const goLogin = (loginRedirect = '') => {
  let path = getCurrentPageUrl();
  if (!path?.includes('login')) {
    Taro.reLaunch({
      url: `/pages/user/account/login/index?${loginRedirect ? 'jump=' + encodeURIComponent(loginRedirect) : ''}`
    });
  }
};

/** 清除登录缓存 */
export const clearLoginCache = () => {
  setToken('');
  setCid('');
  setTenantId('');
  store.dispatch(resetUserInfo());
};

/** 登录失效 */
export const loginAuthInvalid = () => {
  clearLoginCache();
  Taro.showModal({
    title: '提示',
    content: '登录已失效请重新登录',
    showCancel: false,
    confirmText: '去登录',
    confirmColor: mergeTheme.colorBrand6,
    success() {
      goLogin();
    }
  });
};
