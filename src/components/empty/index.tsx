import { Image, Text, View } from '@tarojs/components';

import EmptyIcon from '@/assets/images/home_empty.png';

import styles from './index.module.scss';

type Tprops = {
  src?: string;
  title?: string;
};
const Empty = (props: Tprops) => {
  const { src = EmptyIcon, title = '暂无数据' } = props;
  return (
    <View className={styles['empty']}>
      <Image className={styles['empty-iamge']} src={src} />
      <Text className={styles['empty-title']}>{title}</Text>
    </View>
  );
};

export default Empty;
