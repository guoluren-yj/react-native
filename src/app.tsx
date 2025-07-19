import { store } from '@/store';
import { mergeTheme } from '@/theme';
import { Provider as AntdProvider } from '@ant-design/react-native';
import Taro, { useLaunch } from '@tarojs/taro';
import { PropsWithChildren, useEffect, useState } from 'react';
import { Provider } from 'react-redux';

import { initDateUtil } from '@/utils/date-util';
import { initLanguage } from '@/utils/i18n';
import Trigger from '@/utils/trigger';

import { setFullDict } from '@/store/reducer/dict';

import { queryExtraMetaMapList } from '@/services/common';

import ModalPopupSelect from '@/components/modal-popup-select';

import './app.scss';

// 初始化i18next配置
initLanguage();
// 初始化时间工具
initDateUtil();

const App = (props: PropsWithChildren) => {
  const [showModal, setShowModal] = useState(false);

  /** 初始化App配置 */
  const initAppConfig = () => {};

  /** 初始化全局字典 */
  const initDictionary = async () => {
    try {
      const res = await queryExtraMetaMapList();
      store.dispatch(setFullDict(res?.data || {}));
    } catch (error) {
      console.log(error);
    }
  };

  /** 初始化用户信息 */
  const initUserInfo = () => {};

  /** 初始化用户App配置 */
  const initUserAppConfig = () => {};

  /** 初始化更新程序 */
  const initUpdateProgram = () => {};

  /** 应用启动 */
  useLaunch(() => {
    initDictionary();
    console.info('<==== app launched ====>');
  });
  return (
    <Provider store={store}>
      {/* 多语言、主题配置 */}
      <AntdProvider locale={store.getState()?.locale.language} theme={mergeTheme}>
        {props.children}

        {/* 全局弹框选择 */}
        <Trigger />
      </AntdProvider>
    </Provider>
  );
};

export default App;
