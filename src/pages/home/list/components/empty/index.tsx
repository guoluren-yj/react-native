import { Image, Text, View } from '@tarojs/components';

import styles from './index.module.scss';

type Tprops = {
  src: string;
  title: string;
};
const Empty = (props: Tprops) => {
  return (
    <View className={styles['empty']}>
      <Image className={styles['empty-iamge']} src={props.src} />
      <Text className={styles['empty-title']}>{props.title}</Text>
    </View>
  );
};

export default Empty;
