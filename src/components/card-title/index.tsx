import { Text, View } from '@tarojs/components';

import { mergeTheme } from '@/theme';

import styles from './index.module.scss';

export default (props: { text?: string; noPt?: boolean }) => {
  const { noPt, text } = props;
  return (
    <View className={`${styles['page']} flex flex-row items-center mb-16 ${noPt ? '' : 'pt-32'}`}>
      <View
        className={`${styles['page__card-title']}`}
        style={{
          backgroundColor: mergeTheme.brand_primary
        }}
      ></View>
      <Text className='text-content'>{text}</Text>
    </View>
  );
};
