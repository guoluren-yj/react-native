import '@/src/utils/i18n';
import { PropsWithChildren } from 'react';

import './app.scss';

const App = (props: PropsWithChildren) => {
  return props.children;
};

export default App;
