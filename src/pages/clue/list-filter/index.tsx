import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import { useLoad } from '@tarojs/taro';
import React, { useState } from 'react';

import { blockToSchema } from '@/utils/schema';

import { queryTenantFieldsByBlock } from '@/services/clue';

import SchemaFilter from '@/components/schema-filter';

import styles from './index.module.scss';

const Page: React.FC = () => {
  const [schema, setSchema] = useState<any>({
    classify: {
      type: 'Array<string | number>',
      title: '线索分类',
      'x-decorator': 'FormItem',
      'x-component': 'Checkbox.Tag',
      enum: [
        {
          label: '选项1',
          value: 1
        },
        {
          label: '选项2',
          value: 2
        },
        {
          label: '选项3',
          value: 3
        },
        {
          label: '选项4',
          value: 4
        }
      ],
      'x-validator': [],
      'x-index': 0,
      name: 'classify'
    },
    source: {
      type: 'Array<string | number>',
      title: '线索来源',
      'x-decorator': 'FormItem',
      'x-component': 'Checkbox.Tag',
      enum: [
        {
          label: '选项1',
          value: 1
        },
        {
          label: '选项2',
          value: 2
        }
      ],
      'x-validator': [],
      'x-index': 1,
      name: 'source'
    },
    status: {
      type: 'Array<string | number>',
      title: '线索状态',
      'x-decorator': 'FormItem',
      'x-component': 'Checkbox.Tag',
      enum: [
        {
          label: '选项1',
          value: 1
        },
        {
          label: '选项2',
          value: 2
        }
      ],
      'x-validator': [],
      'x-index': 2,
      name: 'status'
    },
    belonger: {
      type: 'void',
      title: '归属人员',
      'x-decorator': 'FormItem',
      'x-component': 'FormGrid',
      name: 'belonger',
      properties: {
        belongerPersonnel: {
          title: '指定人员 ',
          'x-decorator': 'FormItem',
          'x-component': 'Select',
          'x-validator': [],
          'x-component-props': {
            placeholder: '请选择指定人员',
            payload: {
              selectMode: 'jump',
              selectConfig: {
                url: ''
              }
            }
          },
          'x-decorator-props': {},
          'x-designable-id': 'xfzg88gu46e',
          'x-index': 3,
          name: 'belongerPersonnel'
        },
        belongerDepartment: {
          title: '指定部门',
          'x-decorator': 'FormItem',
          'x-component': 'Select',
          'x-validator': [],
          'x-component-props': { placeholder: '请选择指定部门', selectMode: 'treeModal' },
          'x-decorator-props': {},
          'x-designable-id': 'un2g0q9c3s3',
          'x-index': 4,
          name: 'belongerDepartment'
        }
      }
    },
    follow: {
      type: 'string[]',
      title: '最后跟进时间',
      'x-decorator': 'FormItem',
      'x-component': 'DatePicker.RangePicker',
      'x-validator': [],
      'x-component-props': {},
      'x-decorator-props': {},
      'x-designable-id': 'fgsesqrmapl',
      'x-index': 5,
      name: 'follow'
    }
  });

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
        }
      ];
      setSchema([...newSchema, ...blockToSchema(res.data.records, 'filter')]);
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
