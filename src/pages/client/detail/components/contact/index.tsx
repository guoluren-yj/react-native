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
    <View
      className={`${styles['page']} flex flex-col`}
      onClick={() => {
        Taro.navigateTo({
          url: `/pages/client/detail/secondlevel/contact-detail/index`
        });
      }}
    >
      {list.map((item: any, idx: number) => {
        return (
          <View
            key={idx}
            className={`${styles['page__list-item']} rounded-16 line-bottom mb-20`}
            style={idx === 0 ? { paddingTop: 0 } : {}}
          >
            {idx === 0 && <CardTitle text='联系人' />}
            <View className='flex flex-row justify-between mb-20'>
              <View className='flex flex-row items-center'>
                <Text className='font-bold fs-32 text-title'>赵小刚</Text>
                <View className={`ml-10 border-outline ${styles['page__tag']} text-green`}>首联系人</View>
              </View>
              <View className='flex flex-row items-center'>
                <Icon name='phone' color={mergeTheme.color_icon_base} size={iconSize} />
                <View className='ml-10'>电话</View>
              </View>
            </View>
            <View className='flex flex-row justify-between'>
              <View className='flex flex-row justify-between mb-10'>
                <Text className='text-tip'>手机号码：</Text>
                <Text className='text-tip'>15907224947</Text>
              </View>
              <View className='flex flex-row justify-between mb-10'>
                <Text className='text-tip'>角色：</Text>
                <Text className='text-tip'>站长</Text>
                <Icon name='right' color={mergeTheme.colorGray8} size={iconSize} style={{ opacity: 0.5 }} />
              </View>
            </View>

            <SchemaView schema={schema} noBorder />
          </View>
        );
      })}
    </View>
  );
};
