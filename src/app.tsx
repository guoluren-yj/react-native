import { PropsWithChildren } from 'react';

import './utils/i18n';

import './app.scss';

const App = (props: PropsWithChildren) => {
  return props.children;
};

export default App;
