import { Text, View } from '@tarojs/components';

import styles from './index.module.scss';

export default (props: { text: string }) => {
  return (
    <View className={`${styles['page']} flex flex-row items-center mb-16 pt-32`}>
      <View className={`${styles['page__card-title']} mr-10`}></View>
      <Text>{props.text}</Text>
    </View>
  );
};
