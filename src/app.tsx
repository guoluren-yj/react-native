import { store } from '@/store';
import { mergeTheme } from '@/theme';
import { Provider as AntdProvider } from '@ant-design/react-native';
import Taro, { useLaunch } from '@tarojs/taro';
import { PropsWithChildren, useEffect, useState } from 'react';
import { Provider } from 'react-redux';

import { initDateUtil } from '@/utils/date-util';
import { initLanguage } from '@/utils/i18n';
import Trigger from '@/utils/trigger';

import { SERVICE_WSS_DOMAIN } from './constants/application';
import { initAreaDictionary, initDictionary, initQueryConfig } from './services/common/http';
import { setUserInfo } from './store/reducer/user';
import { getCid, getToken, initAuth } from './utils/auth';
import { openWs } from './utils/globalSoket';
import { StorageKeys, getStorage } from './utils/storage';

import './app.scss';

// 初始化i18next配置
initLanguage();
// 初始化时间工具
initDateUtil();

const App = (props: PropsWithChildren) => {
  const [initApp, setInitApp] = useState(false);
  /** 初始化App配置 */
  const initAppConfig = () => {};

  /** 初始化用户信息 */
  const initUserInfo = async () => {
    try {
      const res = await getStorage(StorageKeys.UserInfo);
      store.dispatch(setUserInfo(res));
    } catch (error) {
      console.log(error, 'initUserInfoError');
    }
  };

  /** 初始化用户App配置 */
  const initUserAppConfig = () => {};

  /** 初始化更新程序 */
  const initUpdateProgram = () => {};

  const getStr = (cid?: string, token?: string) => {
    return `${SERVICE_WSS_DOMAIN}/ws/message/connect?cid=${cid || getCid()}&token=${token || getToken()}`;
  };

  /** 应用启动 */
  useLaunch(() => {
    initAuth((isAuth: boolean) => {
      if (isAuth) {
        initDictionary();
        initAreaDictionary();
        initQueryConfig();
        openWs(getStr);
      }
      setInitApp(true);
    });
    initUserInfo();
    console.info('<==== app launched ====>');
  });
  return (
    <Provider store={store}>
      {/* 多语言、主题配置 */}
      <AntdProvider locale={store.getState()?.locale.language} theme={mergeTheme}>
        {initApp ? props.children : null}
        {/* 全局弹框选择 */}
        <Trigger />
      </AntdProvider>
    </Provider>
  );
};

export default App;
