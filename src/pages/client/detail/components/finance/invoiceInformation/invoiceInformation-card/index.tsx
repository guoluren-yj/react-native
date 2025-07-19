import { mergeTheme } from '@/theme';
import { Button, Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import React, { useState } from 'react';

import { iconSize } from '@/utils/const';

import SchemaView from '@/components/schema-view';

import styles from './index.module.scss';

export default (props: { fillFeild?: string[]; schemaValue?: any; moduleCode: number }) => {
  const { fillFeild, schemaValue, moduleCode } = props;

  return (
    <View className={`${styles['page__list-item']}`}>
      <View className='flex flex-row justify-between mt-20 mb-28'>
        <View className='flex flex-row items-center'>
          <Text className='font-bold fs-32 text-title'>
            <Text className='text-content'>开票日期：</Text>
            <Text className='text-content'>2025.6.18</Text>
          </Text>
        </View>
        <View className='flex flex-row items-center'>
          <Text>增值税专用发票</Text>
        </View>
      </View>
      <View className='flex flex-row justify-between mb-28'>
        <View className='flex flex-row items-center'>
          <Text className='font-bold fs-32 text-title'>
            <Text className='text-content'>开票金额：</Text>
            <Text className='text-content'>￥1000000.00</Text>
          </Text>
        </View>
      </View>
      <View className='flex flex-row justify-between mb-10'>
        <View className='flex flex-row items-center'>
          <Text className='font-bold fs-32 text-title'>
            <Text className='text-content'>发票经手人：</Text>
            <Text className='text-content'>杨景</Text>
          </Text>
        </View>
        <View className='flex flex-row items-center'>
          <Text>2025.06.05 12:12</Text>
        </View>
      </View>
    </View>
  );
};
