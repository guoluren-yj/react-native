import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import { options, useLoad, usePullDownRefresh } from '@tarojs/taro';
import React, { useState } from 'react';

import { blockToSchema, flatSchema } from '@/utils/schema';

import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaForm from '@/components/schema-form';

import styles from './index.module.scss';

const Page: React.FC = () => {
  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);

  useLoad(() => {
    getSchemaConfig();
  });

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({ moduleCode: 1100000, isEditor: 1 });
      const newSchema: API.Common.SchemaConfig[] = [
        ...blockToSchema(res.data.records, 'filter'),
        {
          name: 'follow',
          title: '跟进任务',
          type: 'void',
          'x-decorator': 'FormItem',
          'x-component': 'FormGrid',
          properties: [
            {
              name: 'enableFollow',
              title: '创建下次跟进任务',
              type: 'string',
              'x-decorator': 'FormItem',
              'x-decorator-props': { required: true },
              'x-component': 'Switch',
              'x-component-props': {},
              'x-validator': [],
              'x-index': 0
            },
            {
              name: 'followContent',
              title: '',
              type: 'string',
              'x-decorator': 'FormItem',
              'x-decorator-props': { required: true },
              'x-component': 'Input.TextArea',
              'x-component-props': { placeholder: '跟进任务内容' },
              'x-validator': [],
              'x-index': 0
            },
            {
              name: 'followTime',
              title: '跟进时间',
              type: 'string',
              'x-decorator': 'FormItem',
              'x-decorator-props': { required: true },
              'x-component': 'DatePicker',
              'x-component-props': { placeholder: '请选择' },
              'x-validator': [],
              'x-index': 0
            },
            {
              name: 'followPerson',
              title: '跟进人员',
              type: 'Array<string | number>',
              'x-decorator': 'FormItem',
              'x-decorator-props': { required: true },
              'x-component': 'Select.Single',
              'x-component-props': {
                placeholder: '请选择',
                payload: {
                  selectMode: 'jump'
                }
              },
              'x-validator': [],
              'x-index': 2
            },
            {
              name: 'notifyPerson',
              title: '通知人员',
              type: 'Array<string | number>',
              'x-decorator': 'FormItem',
              'x-decorator-props': { required: true },
              'x-component': 'Select.Multi',
              'x-component-props': {
                placeholder: '请选择',
                payload: {
                  selectMode: 'jump'
                }
              },
              'x-validator': [],
              'x-index': 2
            }
          ]
        }
      ];
      setSchema(newSchema);
    } catch (error) {
      console.info(error);
    }
  };

  return (
    <View className={`${styles['page']} line-top`}>
      <SchemaForm schema={schema}></SchemaForm>
    </View>
  );
};

export default Page;
