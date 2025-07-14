import { View } from '@tarojs/components';

import usePageModel from './model';

import styles from './index.module.scss';

const Page: React.FC = () => {
  const { schema } = usePageModel();

  return (
    <View className={styles['component']}>
      {Object.keys(schema).map((key) => {
        return <div></div>;
      })}
    </View>
  );
};

export default Page;
