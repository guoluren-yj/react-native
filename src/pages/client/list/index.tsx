import { mergeTheme } from '@/theme';
import { Button, Icon } from '@ant-design/react-native';
import { ScrollView, Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useEffect } from 'react';
import 'react-native';

import { pxTransformNumber } from '@/utils/pxTransform';

import CardClient from '../components/card-client';

import styles from './index.module.scss';

const Page: React.FC = () => {
  useEffect(() => {
    console.log(Taro.getSystemInfoSync().windowHeight);
  }, []);

  return (
    <View className={styles['page']}>
      <View>
        <View className={styles['page__header']}>
          <View
            onClick={() => {
              console.log(123);
              Taro.navigateTo({
                url: `/pages/client/search/index`
              });
            }}
          >
            <Icon name='search' color={mergeTheme.color_icon_base} size={20} />
          </View>
          <View className={styles['page__header-title']}>客户</View>
          <View className='flex flex-row'>
            <Text className='text-line-1 fs-28 mr-10'>筛选</Text>
            <Icon name='filter' color={mergeTheme.color_icon_base} />
          </View>
        </View>

        <View className={styles['page__total']}>
          <View>共3923条</View>
          <View className='flex flex-row items-center'>
            <Icon name='plus-circle' color={mergeTheme.color_icon_base} size={18} />
            <View className='text-line-2 fs-28 ml-10'>客户</View>
          </View>
        </View>
      </View>

      <ScrollView
        style={{ backgroundColor: '#fff', height: Taro.getSystemInfoSync().windowHeight - pxTransformNumber(300) }}
      >
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]?.map((item, idx: number) => {
          return <CardClient key={idx} />;
        })}
      </ScrollView>
    </View>
  );
};

export default Page;
