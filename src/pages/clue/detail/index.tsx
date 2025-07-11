// 新建一个函数组件
import { View } from '@tarojs/components';

import styles from './index.module.scss';

const Page: React.FC = () => {
  return <View className={styles['page-wrapper']}>线索</View>;
};

export default Page;
