import { store } from '@/src/store';
import { initLanguage } from '@/src/utils/i18n';
import { Provider as AntdProvider } from '@ant-design/react-native';
import { PropsWithChildren } from 'react';
import { Provider } from 'react-redux';

import './app.scss';

// 初始化i18next配置
initLanguage();

const App = (props: PropsWithChildren) => {
  return (
    <Provider store={store}>
      {/* 多语言包裹 */}
      <AntdProvider locale={store.getState()?.locale.language}>{props.children}</AntdProvider>
    </Provider>
  );
};

export default App;
