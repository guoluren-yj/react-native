import { WingBlank } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import React, { useState } from 'react';

import SchemaView from '@/components/schema-view';

import styles from './index.module.scss';

export default () => {
  const [schema, setSchema] = useState<any>({
    a1: {
      type: 'Array<string | number>',
      title: '基本信息',
      'x-decorator': 'FormItem',
      'x-component': 'Card.title',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a1'
    },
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
    },
    a4: {
      type: 'Array<string | number>',
      title: '客户类型',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a4'
    },
    a5: {
      type: 'Array<string | number>',
      title: '客户阶段',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a5'
    },
    a6: {
      type: 'Array<string | number>',
      title: '客户星级',
      'x-decorator': 'FormItem',
      'x-component': 'Star.level',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a6'
    },
    a7: {
      type: 'Array<string | number>',
      title: '客户来源',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a7'
    },
    a8: {
      type: 'Array<string | number>',
      title: '客户身份',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a8'
    },

    a9: {
      type: 'Array<string | number>',
      title: '系统信息',
      'x-decorator': 'FormItem',
      'x-component': 'Card.title',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a9'
    },
    a10: {
      type: 'Array<string | number>',
      title: '系统编号',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a10'
    },
    a11: {
      type: 'Array<string | number>',
      title: '创建人员',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a11'
    },
    a12: {
      type: 'Array<string | number>',
      title: '前归属人',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a12'
    },
    a13: {
      type: 'Array<string | number>',
      title: '创建时间',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a13'
    },
    a14: {
      type: 'Array<string | number>',
      title: '更新时间',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a14'
    },
    a15: {
      type: 'Array<string | number>',
      title: '最后跟进',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a15'
    },
    a16: {
      type: 'Array<string | number>',
      title: '下次跟进',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a16'
    }
  });
  return (
    <View className={`${styles['page']}`}>
      <SchemaView schema={schema} />
    </View>
  );
};
