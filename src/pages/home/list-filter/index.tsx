import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import { useLoad } from '@tarojs/taro';
import React, { useState } from 'react';

import { blockToSchema, flatSchema } from '@/utils/schema';

import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaFilter from '@/components/schema-filter';

import styles from './index.module.scss';

const Page: React.FC = () => {
  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);

  useLoad(() => {
    getSchemaConfig();
  });

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const newSchema: API.Common.SchemaConfig[] = [
        {
          name: 'classify',
          title: '日程状态筛选',
          'x-decorator': 'FormItem',
          'x-component': 'Checkbox.Tag.Single',
          enum: [
            {
              dataValue: '选项1',
              dataKey: '1'
            },
            {
              dataValue: '选项2',
              dataKey: '2'
            },
            {
              dataValue: '选项3',
              dataKey: '3'
            },
            {
              dataValue: '选项4',
              dataKey: '4'
            }
          ]
        },
        {
          name: 'classify',
          title: '日程负责人筛选',
          'x-decorator': 'FormItem',
          'x-component': 'Checkbox.Tag.Single',
          enum: [
            {
              dataValue: '全部',
              dataKey: ''
            },
            {
              dataValue: '本人的',
              dataKey: '1'
            },
            {
              dataValue: '下属的',
              dataKey: '2'
            }
          ]
        },
        {
          name: 'belonger',
          title: '',
          'x-decorator': 'FormItem',
          'x-component': 'FormGrid',
          properties: [
            {
              name: 'searchUserIds',
              title: '指定人员',
              'x-decorator': 'FormItem',
              'x-component': 'Select.Multi',
              'x-component-props': {
                title: '指定人员',
                placeholder: '请选择',
                selectMode: 'jump',
                selectConfig: {
                  title: '指定人员',
                  pageUrl: '/pages/common/select-personnel/index',
                  url: ''
                }
              }
            },
            {
              name: 'groupCodes',
              title: '指定部门',
              'x-decorator': 'FormItem',
              'x-component': 'Select.Multi',
              'x-component-props': {
                title: '指定部门',
                placeholder: '请选择',
                selectMode: 'treeModal',
                selectConfig: {
                  url: ''
                }
              }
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
      <SchemaFilter schema={schema}></SchemaFilter>
    </View>
  );
};

export default Page;
