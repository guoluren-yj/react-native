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
    <View
      className={`${styles['page__list-item']}`}
      onClick={() => {
        Taro.navigateTo({
          url: `/pages/client/detail/secondlevel/contract-detail/index?moduleCode=${moduleCode}`
        });
      }}
    >
      <View className='flex flex-row justify-between mt-20 mb-28'>
        <View className='flex flex-row items-center'>
          <Text className='font-bold fs-32 text-title'>
            <Text className='text-content'>客户名称：</Text>
            <Text className='text-content'>哈哈哈哈哈哈哈</Text>
          </Text>
        </View>
        <View className='flex flex-row items-center'>
          <Text className='text-green'>生效中</Text>
        </View>
      </View>
      <View className='flex flex-row justify-between mb-28'>
        <View className='flex flex-row items-center'>
          <Text className='font-bold fs-32 text-title'>
            <Text className='text-content'>签约主体：</Text>
            <Text className='text-content'>哈哈哈哈哈哈哈</Text>
          </Text>
        </View>
      </View>
      <View className='flex flex-row justify-between mb-28'>
        <View className='flex flex-row items-center'>
          <Text className='font-bold fs-32 text-title'>
            <Text className='text-content'>签约日期：</Text>
            <Text className='text-content'>2025.06.06</Text>
          </Text>
        </View>
      </View>
      <View className='flex flex-row justify-between mb-10'>
        <View className='flex flex-row items-center'>
          <Text className='text-content'>合同日期：</Text>
          <Text className='text-content'>2025.06.06 - 2025.06.06</Text>
        </View>
        <Icon name='right' color={mergeTheme.colorGray10} size={iconSize} style={{ opacity: 0.5 }} />
      </View>
    </View>
  );
};
