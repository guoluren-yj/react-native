import { Provider as AntdProvider } from '@ant-design/react-native';
import Taro, { useLaunch } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { StatusBar } from 'react-native';
import { Provider } from 'react-redux';

import { store } from '@/store';
import { mergeTheme } from '@/theme';
import { initDateUtil } from '@/utils/date-util';
import useLogin from '@/utils/hooks/use-login';
import { initI18N } from '@/utils/i18n';

import UpdateApp from './components/update-app';
import { compareVersions, loadVersion } from './components/update-app/update';

import { VERSION } from './constants/application';

import './app.scss';

// 初始化i18next配置
initI18N();
// 初始化时间工具
initDateUtil();

type AppProps = {
  children?: React.ReactNode;
};

const App: React.FC<AppProps> = (props) => {
  const { children } = props;

  const { initUserInfo, initDictionary, initSoket, initToken } = useLogin();

  /** 权限是否初始化完成 */
  const [isInitAuth, setIsInitAuth] = useState(false);
  /** 当前语言 */
  const lang = store.getState()?.locale.language;

  const [app, setApp] = useState({ appVisible: false, versionInfo: {} });

  const handleChangeCompany = (res: any) => {
    console.log('公司切换了', res);
    setIsInitAuth(res?.data?.isInitAuth);
  };

  useEffect(() => {
    Taro.eventCenter.on('ChangeCompanyEvent', handleChangeCompany);
    return () => {
      Taro.eventCenter.off('ChangeCompanyEvent', handleChangeCompany);
    };
  }, [isInitAuth]);

  /** 应用启动 */
  useLaunch(async () => {
    console.info('<==== app launched start ====>');
    initAppConfig();
    await initUpdateProgram();
    initUserConfig();
    console.info('<==== app launched end ====>');
  });

  /** 初始化App配置 */
  const initAppConfig = () => {
    StatusBar.setBarStyle(mergeTheme.rnStatusBarBarStyle);
    StatusBar.setBackgroundColor(mergeTheme.rnStatusBarBackgroundColor);
  };

  /** 初始化更新程序 */
  const initUpdateProgram = () => {
    return new Promise(async (resolve, reject) => {
      try {
        const res = await loadVersion();
        if (res.result === 0) {
          if (compareVersions(res.data.version, VERSION) > 0) {
            setApp({ appVisible: true, versionInfo: res.data });
            reject();
          }
        }
        resolve(true);
      } catch (error) {
        resolve(true);
      }
    });
  };

  /** 初始化用户配置 */
  const initUserConfig = async () => {
    await initToken();
    await initUserInfo();
    setIsInitAuth(true);
    initDictionary();
    initSoket();
  };

  return (
    <Provider store={store}>
      {/* 多语言、主题配置 */}
      {isInitAuth && (
        <AntdProvider locale={lang} theme={mergeTheme}>
          {children}
        </AntdProvider>
      )}
      <UpdateApp
        visible={app.appVisible}
        versionInfo={app.versionInfo}
        onCancel={() => {
          setApp({ appVisible: false, versionInfo: {} });
          initUserConfig();
        }}
      />
    </Provider>
  );
};

export default App;
