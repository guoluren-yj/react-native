import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import React, { useState } from 'react';

import CardTitle from '@/components/card-title';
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
    <View
      className={`${styles['page']} flex flex-col`}
      onClick={() => {
        Taro.navigateTo({
          url: `/pages/client/detail/secondlevel/invoice-detail/index`
        });
      }}
    >
      {list.map((item: any, idx: number) => {
        return (
          <View
            key={idx}
            className={`${styles['page__list-item']} rounded-16 line-bottom mb-28`}
            style={idx === 0 ? { paddingTop: 0 } : {}}
          >
            {idx === 0 && <CardTitle text='发票信息' />}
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

            <SchemaView schema={schema} noBorder />
          </View>
        );
      })}
    </View>
  );
};
