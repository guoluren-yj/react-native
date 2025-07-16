import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import { options, useLoad, usePullDownRefresh } from '@tarojs/taro';
import React, { useState } from 'react';

import SchemaForm from '@/components/schema-form';

import styles from './index.module.scss';

const Page: React.FC = () => {
  const [schema, setSchema] = useState<any>({
    belonger: {
      name: 'belonger',
      title: '基本信息',
      type: 'void',
      'x-decorator': 'FormItem',
      'x-component': 'FormGrid',
      properties: {
        userName: {
          name: 'userName',
          title: '客户名称',
          type: 'string',
          'x-decorator': 'FormItem',
          'x-decorator-props': { required: true },
          'x-component': 'Input.Duplicate',
          'x-component-props': {
            maxLength: 25,
            placeholder: '输入客户名称',
            payload: {
              reqUrl: '',
              reqParams: {}
            }
          },
          'x-validator': [[{ required: true, message: '请输入客户名称' }]],
          'x-index': 0
        },
        source: {
          name: 'source',
          title: '线索来源',
          type: 'Array<string | number>',
          'x-decorator': 'FormItem',
          'x-decorator-props': { required: true },
          'x-component': 'Select',
          'x-component-props': {
            placeholder: '请选择指定人员',
            payload: {
              noStyle: true,
              selectMode: 'modal',
              options: [
                {
                  dataValue: '选项1',
                  dataKey: 1
                },
                {
                  dataValue: '选项2',
                  dataKey: 2
                },
                {
                  dataValue: '选项3',
                  dataKey: 3
                },
                {
                  dataValue: '选项4',
                  dataKey: 4
                }
              ]
            }
          },
          'x-validator': [],
          'x-index': 1
        }
      }
    }
  });

  return (
    <View className={`${styles['page']} line-top`}>
      <SchemaForm schema={schema}></SchemaForm>
    </View>
  );
};

export default Page;
