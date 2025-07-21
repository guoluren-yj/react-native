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
      const res = await queryTenantFieldsByBlock({
        moduleCode: 1200000,
        isSearch: 1,
        isEnableBlock: 1,
        isEnable: 1,
        invertBlockCode: '1209000,1208000,1207000,1206000,1205000,1204000'
      });
      const newSchema: API.Common.SchemaConfig[] = [
        {
          name: 'classify',
          title: '客户分类',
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
        ...flatSchema(blockToSchema(res.data.records, 'filter')),
        {
          name: 'belonger',
          title: '归属人员',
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
                  title: '选择指定人员',
                  url: '/employee/pages',
                  pageUrl: '/pages/common/select-personnel/index',
                  name: 'searchUserIds'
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
        },
        {
          name: 'lastFollow',
          title: '最后跟进时间',
          'x-decorator': 'FormItem',
          'x-component': 'DatePicker.RangePicker'
        }
      ];
      setSchema(newSchema);
    } catch (error) {
      console.info(error);
    }
  };

  return (
    <View className={`${styles['page']} line-top`}>
      <SchemaFilter
        schema={schema}
        onChange={(data) => {
          console.log('11111111', data);
        }}
      ></SchemaFilter>
    </View>
  );
};

export default Page;
