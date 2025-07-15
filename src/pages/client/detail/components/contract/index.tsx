import { Button, Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import React, { useState } from 'react';

import { mergeTheme } from '@/theme/index';
import { iconSize } from '@/utils/const';

import CardTitle from '@/components/card-title';
import Radius from '@/components/radius';
import SchemaView from '@/components/schema-view';

import styles from './index.module.scss';

export default (props: { search?: Boolean }) => {
  const [list, setList] = useState<any>([{}, {}, {}]);

  const [schema, setSchema] = useState<any>({
    a2: {
      type: 'Array<string | number>',
      title: '客户名称',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a2'
    },
    a3: {
      type: 'Array<string | number>',
      title: '助记名称',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a3'
    }
  });

  return (
    <View className={`${styles['page']} flex flex-col`}>
      {list.map((item: any, idx: number) => {
        return (
          <View
            key={idx}
            className={`${styles['page__list-item']} rounded-16 line-bottom mb-28`}
            style={idx === 0 ? { paddingTop: 0 } : {}}
            onClick={() => {
              Taro.navigateTo({
                url: `/pages/client/detail/secondlevel/contract-detail/index`
              });
            }}
          >
            {idx === 0 && <CardTitle text='合同' />}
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

            <SchemaView schema={schema} noBorder />
          </View>
        );
      })}
    </View>
  );
};
