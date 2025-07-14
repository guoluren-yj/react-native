import { View } from '@tarojs/components';

import usePageModel from './model';

import styles from './index.module.scss';

const Page: React.FC = () => {
  const { statusBarHeight } = usePageModel();

  return <View className={styles['component']}>111</View>;
};

export default Page;
