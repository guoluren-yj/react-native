import { WingBlank } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import React, { useState } from 'react';

import SchemaView from '@/components/schema-view';

import InvoiceInformation from './invoiceInformation';

import styles from './index.module.scss';

export default () => {
  const [schema, setSchema] = useState<any>({
    a1: {
      type: 'Array<string | number>',
      title: '银行卡信息',
      'x-decorator': 'FormItem',
      'x-component': 'Card.title',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a1'
    },
    a2: {
      type: 'Array<string | number>',
      title: '开户方名称',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a2'
    },
    a3: {
      type: 'Array<string | number>',
      title: '类型',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a3'
    },
    a4: {
      type: 'Array<string | number>',
      title: '开户银行',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a4'
    },
    a5: {
      type: 'Array<string | number>',
      title: '银行账户',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a5'
    },
    a6: {
      type: 'Array<string | number>',
      title: '开户支行',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a6'
    },
    a7: {
      type: 'Array<string | number>',
      title: '录入时间',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a7'
    },

    a9: {
      type: 'Array<string | number>',
      title: '开票信息',
      'x-decorator': 'FormItem',
      'x-component': 'Card.title',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a9'
    },
    a10: {
      type: 'Array<string | number>',
      title: '抬头',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a10'
    },
    a11: {
      type: 'Array<string | number>',
      title: '纳税人识别号',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a11'
    },
    a12: {
      type: 'Array<string | number>',
      title: '注册地址',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a12'
    },
    a13: {
      type: 'Array<string | number>',
      title: '电话',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a13'
    },
    a14: {
      type: 'Array<string | number>',
      title: '开户行',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a14'
    },
    a15: {
      type: 'Array<string | number>',
      title: '录入时间',
      'x-decorator': 'FormItem',
      'x-component': 'text',
      enum: [],
      'x-validator': [],
      'x-index': 0,
      name: 'a15'
    }
  });
  return (
    <View className={`${styles['page']}`}>
      <SchemaView schema={schema} />
      <InvoiceInformation />
    </View>
  );
};
