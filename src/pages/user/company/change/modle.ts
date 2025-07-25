import { store } from '@/store';
import Taro from '@tarojs/taro';

import { APP_ID } from '@/constants/application';
import { getWSStr, setCid, setTenantId } from '@/utils/auth';
import { openWs } from '@/utils/globalSoket';
import fetchApi from '@/utils/http';
import { StorageKeys, setStorage } from '@/utils/storage';

import { setUserInfo } from '@/store/reducer/user';

import { initAreaDictionary, initDictionary, initQueryConfig } from '@/services/common/http';

export const checkOpenApp = async (userInfo: any, item: any) => {
  if (!item.tenant) {
    Taro.showToast({
      title: '当前公司不是平台租户，请联系平台管理员！'
    });
    return;
  }

  const { status, id } = item.tenant;
  if (status === 2) {
    Taro.showToast({
      title: '当前公司已禁用，暂时无法登录！请联系平台管理员！'
    });
    return;
  }

  await setCid(item.companyVo.companyId);
  await setTenantId(id);
  try {
    Taro.showLoading({
      title: '加载中'
    });
    const res: any = await fetchApi(
      'GET',
      '/user/app/list',
      {},
      {
        customHost: 'Moss',
        customService: 'PermissionServer'
      }
    );
    if (res.result === 0) {
      const isHas = res.data.records.find((i: any) => i.appId === APP_ID);
      if (isHas) {
        Taro.showToast({
          title: '登录失败，您暂无当前应用权限，请联系贵司管理员！'
        });
        return;
      }

      const user = {
        userInfo: userInfo,
        companyInfo: item.companyVo
      };
      await setStorage(StorageKeys.UserInfo, user);
      store.dispatch(setUserInfo(user));
      Taro.reLaunch({
        url: `pages/home/list/index`
      });
      initDictionary();
      initQueryConfig();
      initAreaDictionary();
      openWs(getWSStr);
    }
  } catch (error) {
    console.log('error', error);
  } finally {
    Taro.hideLoading();
  }
};
