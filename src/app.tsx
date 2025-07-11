import { store } from '@/src/store';
import { initLanguage } from '@/src/utils/i18n';
import { Provider as AntdProvider } from '@ant-design/react-native';
import { PropsWithChildren } from 'react';
import { Provider } from 'react-redux';

import './app.scss';

// 初始化i18next配置
initLanguage();

const App = (props: PropsWithChildren) => {
  // 取后续redux存的多语言文件
  const currentLocale = {};
  return (
    <AntdProvider locale={currentLocale}>
      <Provider store={store}>{props.children}</Provider>
    </AntdProvider>
  );
};

export default App;
