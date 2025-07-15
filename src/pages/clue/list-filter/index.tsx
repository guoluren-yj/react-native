import { View } from '@tarojs/components';

import DataFilter from '@/components/data-filter';

import styles from './index.module.scss';

const Page: React.FC = () => {
  return (
    <View className={`${styles['page']} line-top`}>
      <DataFilter></DataFilter>
    </View>
  );
};

export default Page;
