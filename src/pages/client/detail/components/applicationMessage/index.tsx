import { WingBlank } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import React, { useState } from 'react';

import SchemaView from '@/components/schema-view';

import styles from './index.module.scss';

export default () => {
  const [schema, setSchema] = useState<any>({
    a1: {
      type: 'Array<string | number>',
      title: '应用信息',
      'x-decorator': 'FormItem',
      'x-component': 'Card.title',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a1'
    },
    a2: {
      type: 'Array<string | number>',
      title: '开通平台应用数量',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a2'
    },
    a3: {
      type: 'Array<string | number>',
      title: '超管姓名',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a3'
    },
    a4: {
      type: 'Array<string | number>',
      title: '超管手机号',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a4'
    },
    a5: {
      type: 'Array<string | number>',
      title: '电子邮箱',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a5'
    },
    a6: {
      type: 'Array<string | number>',
      title: '创建时间',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a6'
    }
  });
  return (
    <View className={`${styles['page']}`}>
      <SchemaView schema={schema} />
    </View>
  );
};
