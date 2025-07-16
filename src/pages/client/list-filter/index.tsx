import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import { useLoad } from '@tarojs/taro';
import React, { useState } from 'react';

import DataFilter from '@/components/schema-filter';

import styles from './index.module.scss';

const Page: React.FC = () => {
  const [schema, setSchema] = useState<any>({
    classify: {
      type: 'Array<string | number>',
      title: '客户分类',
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
      title: '客户阶段',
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
      title: '客户星级',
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
    status1: {
      type: 'Array<string | number>',
      title: '客户状态',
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
      name: 'status1'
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
          'x-component': 'Pick',
          'x-validator': [],
          'x-component-props': {
            placeholder: '请选择指定人员',
            selectMode: 'jump',
            selectPayload: {
              jumpPage: '',
              jumpQuery: ''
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
          'x-component': 'Pick',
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

  return (
    <View className={`${styles['page']} line-top`}>
      <DataFilter
        schema={schema}
        onChange={(values) => {
          console.log(values);
        }}
      ></DataFilter>
    </View>
  );
};

export default Page;
