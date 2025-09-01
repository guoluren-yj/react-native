import { Provider as AntdProvider } from '@ant-design/react-native';
import Taro, { useLaunch } from '@tarojs/taro';
import { useRequest } from 'ahooks';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StatusBar } from 'react-native';
import { Provider } from 'react-redux';

import { store } from '@/store';
import { mergeTheme } from '@/theme';
import { initDateUtil } from '@/utils/date-util';
import useLogin from '@/utils/hooks/use-login';
import { initI18N } from '@/utils/i18n';

import Alert from './components/alert';
import UpdateApp from './components/update-app';
import { compareVersions, loadVersion } from './components/update-app/update';

import { VERSION } from './constants/application';
import { goLogin } from './utils/hooks/use-login/helper';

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
  const { t, ready } = useTranslation(['login', 'app']);

  const { initUserInfo, initDictionary, initSoket, initToken } = useLogin();

  /** 权限是否初始化完成 */
  const [isInitAuth, setIsInitAuth] = useState(false);
  /** 当前语言 */
  const lang = store.getState()?.locale.language;
  /** app信息 */
  const [app, setApp] = useState({ appVisible: false, versionInfo: {} });
  /** 是否登录 */
  const [isLogin, setIsLogin] = useState(false);

  /** 切换公司 */
  const handleChangeCompany = (res: any) => {
    setIsInitAuth(res?.data?.isInitAuth);
  };

  /** 监听切换公司 */
  useEffect(() => {
    Taro.eventCenter.on('ChangeCompanyEvent', handleChangeCompany);
    return () => {
      Taro.eventCenter.off('ChangeCompanyEvent', handleChangeCompany);
    };
  }, [isInitAuth, isLogin]);

  /** 设置多语言tabBar文字 */
  useEffect(() => {
    if (ready) {
      ['app:tabBar.list.home', 'app:tabBar.list.clue', 'app:tabBar.list.client', 'app:tabBar.list.setting'].forEach(
        (item: any, index) => {
          Taro.setTabBarItem({
            index: index,
            text: t(item)
          });
        }
      );
    }
  }, [t('app:tabBar.list.home'), ready]);

  const { run } = useRequest(
    async () => {
      setIsLogin(true);
      setTimeout(() => {
        Taro.hideLoading(); // 防止有接口loading 没有关闭
      }, 500);
      return new Promise((resolve, reject) => {});
    },
    {
      debounceWait: 500,
      manual: true
    }
  );

  const handleUserLoginAgain = () => {
    run();
  };

  useEffect(() => {
    Taro.eventCenter.on('UserLoginAgain', handleUserLoginAgain);
    return () => {
      Taro.eventCenter.off('UserLoginAgain', handleUserLoginAgain);
    };
  }, [isLogin, isInitAuth]);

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

  const renderLoginAlert = () => {
    return (
      isLogin && (
        <Alert
          content={t('login.tokenExpired')}
          footerButtons={[
            {
              text: t('login.confirm'),
              style: { color: mergeTheme.brand_primary },
              onPress: () => {
                setIsLogin(false);
                goLogin();
              }
            }
          ]}
        />
      )
    );
  };

  return (
    <Provider store={store}>
      {/* 多语言、主题配置 */}
      {isInitAuth && ready && (
        <AntdProvider locale={lang} theme={mergeTheme}>
          {children}
          {renderLoginAlert()}
        </AntdProvider>
      )}
      {!isInitAuth && ready && (
        <AntdProvider>
          <UpdateApp
            visible={app.appVisible}
            versionInfo={app.versionInfo}
            onCancel={() => {
              setApp({ appVisible: false, versionInfo: {} });
              initUserConfig();
            }}
          />
        </AntdProvider>
      )}
    </Provider>
  );
};

export default App;
