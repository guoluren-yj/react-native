import { PropsWithChildren } from 'react';
import './app.scss';
import './utils/i18n';

const App = (props: PropsWithChildren) => {
  return props.children;
};

export default App;
