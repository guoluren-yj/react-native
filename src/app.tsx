import { initLanguage } from '@/src/utils/i18n';
import { PropsWithChildren } from 'react';

import './app.scss';

// 初始化i18next配置
initLanguage();

const App = (props: PropsWithChildren) => {
  return props.children;
};

export default App;
