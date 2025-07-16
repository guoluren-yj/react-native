import { mergeTheme } from '@/theme';
import { Button, Icon } from '@ant-design/react-native';
import { ScrollView, Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useEffect, useState } from 'react';

import { iconSize } from '@/utils/const';
import { pxTransformNumber } from '@/utils/tools';

import styles from './index.module.scss';

const Page = () => {
  return (
    <View className={styles['page']}>
      <View>
        <View className={styles['page__header']}>
          <View
            onClick={() => {
              // Taro.navigateTo({
              //   url: `/pages/client/search/index`
              // });
              Taro.navigateTo({
                url: `/pages/common/select-page/index`
              });
            }}
          >
            <Icon name='left' color={mergeTheme.color_icon_base} size={iconSize} />
          </View>
          <View className={`${styles['page__header-title']} text-center`}>客户</View>
        </View>
      </View>
    </View>
  );
};

export default Page;
