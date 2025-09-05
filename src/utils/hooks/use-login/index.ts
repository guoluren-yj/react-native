import Taro from '@tarojs/taro';
import React, { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import { APP_ID } from '@/constants/application';
import { store } from '@/store';
import { getAreaDictionary, getDictionary } from '@/store/reducer/dict';
import { getQueryConfig, getQueryFunctionCodeList, getUserInfo as getStoreUserInfo } from '@/store/reducer/user';
import { mergeTheme } from '@/theme';
import { getCid, getTenantId, getToken, initAuth, setCid, setTenantId } from '@/utils/auth';
import { getWSStr, openWs, stop } from '@/utils/soket';
import { setData } from '@/utils/transform';

import { getUserAppAuth } from '@/services/user';

import { clearLoginCache, goLogin } from './helper';

type LoginProps = {};

const useLogin = (props?: LoginProps) => {
  const { t } = useTranslation(['common', 'user']);
  /** 点击校验是否登录 */
  const checkLogin = (isTip = true, loginRedirect = '') => {
    if (getToken()) {
      return true;
    } else {
      if (isTip) {
        Taro.showModal({
          title: t('user:login.tip'),
          content: t('user:login.needLogin'),
          confirmText: t('user:login.confirm'),
          cancelText: t('user:login.cancel'),
          confirmColor: mergeTheme.colorBrand6,
          success: (res) => {
            if (res.confirm) {
              goLogin(loginRedirect);
            }
          }
        });
      }
      return false;
    }
  };

  /** 退出登录 */
  const loginOut = () => {
    clearLogin();
    goLogin();
  };

  /** 获取用户信息 */
  const getUserInfo = () => {
    return store.dispatch(getStoreUserInfo()).unwrap();
  };

  /** 清除登录信息 */
  const clearLogin = () => {
    clearLoginCache();
  };

  /** 初始化用户token */
  const initToken = async () => {
    try {
      console.info('<==== 初始化用户权限开始 ====>');
      await initAuth();
    } catch (error) {
      console.info('初始化用户权限错误 ====>', error);
    } finally {
      console.info('<==== 初始化用户权限结束 ====>');
    }
  };

  /** 初始化用户信息 */
  const initUserInfo = async () => {
    try {
      console.info('<==== 初始化用户信息开始 ====>');
      await Promise.all([
        getUserInfo(),
        store.dispatch(getQueryConfig()).unwrap(),
        store.dispatch(getQueryFunctionCodeList()).unwrap()
      ]);
    } catch (error) {
      console.info('init user info error ====>', error);
    } finally {
      Taro.eventCenter.trigger('ChangeCompanyEvent', { data: { isInitAuth: true } });
      console.info('<==== 初始化用户信息结束 ====>');
    }
  };

  /** 初始化字典 */
  const initDictionary = async () => {
    try {
      console.info('<==== 初始化字典开始 ====>');
      store.dispatch(getDictionary());
      store.dispatch(
        getAreaDictionary({
          dataTypeCode: 'common.district',
          level: 3
        })
      );
    } catch (error) {
      console.info('初始化字典错误 ====>', error);
    } finally {
      console.info('<==== 初始化字典结束 ====>');
    }
  };

  /** 初始化Soket */
  const initSoket = () => {
    console.info('<==== 初始化Soket开始 ====>');
    getToken() && openWs(getWSStr);
    console.info('<==== 初始化Soket结束 ====>');
  };

  /** 校验app权限 */
  const checkOpenApp = async (newUserInfo: any, item: any) => {
    try {
      if (!item.tenant) {
        Taro.showToast({
          title: t('user:user.changeCompany.error'),
          icon: 'none'
        });
        return;
      }

      const { status, id } = item.tenant;
      if (status === 2) {
        Taro.showToast({
          title: t('user:user.changeCompany.error1'),
          icon: 'none'
        });
        return;
      }

      const newCompanyId = getCid();
      const newTenantId = getTenantId();

      // 此处用于 给 getUserAppAuth使用
      await setCid(item.companyVo.companyId);
      await setTenantId(id);
      Taro.showLoading({
        title: t('common:message.loading')
      });
      const res = await getUserAppAuth();
      Taro.hideLoading();
      if (res.result === 0) {
        const isHas = res.data.records.find((i: any) => i.appCode === APP_ID);
        if (!isHas) {
          Taro.showToast({
            title: t('user:user.changeCompany.error2'),
            icon: 'none'
          });
          if (newCompanyId && newTenantId) {
            // 需要还原之前的
            await setCid(newCompanyId);
            await setTenantId(newTenantId);
          } else {
            await setCid('');
            await setTenantId('');
          }
          return;
        }

        // 清空tabPage筛选
        setData('cleanHomeFilter', true);
        setData('cleanClueFilter', true);
        setData('cleanClientFilter', true);
        Taro.eventCenter.trigger('ChangeCompanyEvent', { data: { isInitAuth: false } });
        initUserInfo();
        initDictionary();
        Taro.reLaunch({
          url: `pages/home/list/index`
        });
        stop();
        setTimeout(() => {
          initSoket(); // 放最后会抛异常
        }, 500);
      }
    } catch (error) {
      Taro.hideLoading();
      console.info('error', error);
    }
  };

  return {
    checkLogin,
    getUserInfo,
    clearLogin,
    loginOut,
    initUserInfo,
    initDictionary,
    initSoket,
    checkOpenApp,
    initToken
  };
};

export default useLogin;
