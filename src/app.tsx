import { store } from '@/src/store';
import { initLanguage } from '@/src/utils/i18n';
import { PropsWithChildren } from 'react';
import { Provider } from 'react-redux';

import './app.scss';

// 初始化i18next配置
initLanguage();

const App = (props: PropsWithChildren) => {
  return <Provider store={store}>{props.children}</Provider>;
};

export default App;
