import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import { useLoad } from '@tarojs/taro';
import React, { useState } from 'react';

import { blockToSchema } from '@/utils/schema';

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
      const res = await queryTenantFieldsByBlock({ moduleCode: 1100000, isSearch: 1 });
      const newSchema: API.Common.SchemaConfig[] = [
        {
          name: 'classify',
          type: 'Array<string | number>',
          title: '线索分类',
          'x-decorator': 'FormItem',
          'x-component': 'Checkbox.Tag',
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
        ...blockToSchema(res.data.records, 'filter')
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
