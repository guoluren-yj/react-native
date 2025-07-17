import { Button, Icon, Steps, Tabs, WingBlank } from '@ant-design/react-native';
import { Image, ScrollView, Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { Audio } from 'expo-av';
import { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';

import { mergeTheme } from '@/theme/index';
import { iconSize } from '@/utils/const';
import { pxTransformNumber } from '@/utils/tools';

import SchemaView from '@/components/schema-view';

import ActionBar from './actionBar';

import styles from './index.module.scss';

const Page: React.FC = () => {
  const [schema, setSchema] = useState<any>({
    a2: {
      type: 'Array<string | number>',
      title: '任务内容',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a2'
    },
    a3: {
      type: 'Array<string | number>',
      title: '任务状态',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a3'
    },
    a4: {
      type: 'Array<string | number>',
      title: '跟进时间',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a4'
    },
    a5: {
      type: 'Array<string | number>',
      title: '关联业务',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a5'
    },
    a6: {
      type: 'Array<string | number>',
      title: '负责人员',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a6'
    },
    a7: {
      type: 'Array<string | number>',
      title: '创建人',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a7'
    },
    a8: {
      type: 'Array<string | number>',
      title: '创建时间',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a8'
    }
  });

  useEffect(() => {}, []);
  return (
    <View className={`${styles['page']} page-container`}>
      <SchemaView schema={schema} />
      {/* 操作栏 */}
      <ActionBar />
    </View>
  );
};

export default Page;
