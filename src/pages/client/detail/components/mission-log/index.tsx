import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import React, { useState } from 'react';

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
            className={`${styles['page__list-item']} rounded-16 line-bottom mb-20`}
            style={idx === 0 ? { paddingTop: 0 } : {}}
            onClick={() => {
              Taro.navigateTo({
                url: `/pages/client/detail/secondlevel/mission-log-detail/index`
              });
            }}
          >
            {idx === 0 && <CardTitle text='任务记录' />}
            <View className='flex flex-row mb-10 justify-between'>
              <View className='flex flex-row items-center'>
                <Text className='font-bold fs-32 text-title'>
                  <Text className='text-content'>2023.12.12 12:12:12</Text>
                </Text>
              </View>
              <View className='flex flex-row items-center'>
                <Radius bgColor='red' />
                <Text className='text-red'>进行中</Text>
              </View>
            </View>
            <View className='flex flex-row justify-between mb-10'>
              <View className='flex flex-row justify-between mb-10'>
                <Text className='text-subtitle'>
                  客户对产品意向很高，但是希望价格能有优惠，有折扣或优惠套餐等客户对产品意向很高，但是希望价格能有优惠，有折扣或优惠套餐等客户对产品意向很高，但是希望价格能有优惠，有折扣或优惠套餐等
                </Text>
              </View>
            </View>
            <View className='flex flex-row justify-between mb-10'>
              <View className='flex flex-row mb-10 flex-end flex-right'>
                <Text>杨景</Text>
              </View>
            </View>

            <SchemaView schema={schema} noBorder />
          </View>
        );
      })}
    </View>
  );
};
