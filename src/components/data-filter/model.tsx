import Taro, { pxTransform } from '@tarojs/taro';
import { useState } from 'react';

import useWindowInfo from '@/utils/hooks/use-window-info';

const usePageModel = () => {
  const [schema, setSchema] = useState({
    type: 'object',
    properties: {
      ianqnvrh4k6: {
        type: 'Array<string | number>',
        title: '状态分类',
        'x-decorator': 'FormItem',
        'x-component': 'Checkbox.Group',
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
        'x-decorator-props': {},
        'x-designable-id': 'ianqnvrh4k6',
        'x-index': 0
      },
      wnsaoyxgxr8: {
        type: 'Array<string | number>',
        title: '线索来源',
        'x-decorator': 'FormItem',
        'x-component': 'Checkbox.Group',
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
        'x-decorator-props': {},
        'x-designable-id': 'wnsaoyxgxr8',
        'x-index': 1
      },
      duiwd8o0jdg: {
        type: 'Array<string | number>',
        title: '线索状态',
        'x-decorator': 'FormItem',
        'x-component': 'Checkbox.Group',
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
        'x-decorator-props': {},
        'x-designable-id': 'duiwd8o0jdg',
        'x-index': 2
      },
      xfzg88gu46e: {
        title: '归属人员',
        'x-decorator': 'FormItem',
        'x-component': 'Select',
        'x-validator': [],
        'x-component-props': {},
        'x-decorator-props': {},
        'x-designable-id': 'xfzg88gu46e',
        'x-index': 3
      },
      un2g0q9c3s3: {
        title: '归属人部门',
        'x-decorator': 'FormItem',
        'x-component': 'Select',
        'x-validator': [],
        'x-component-props': {},
        'x-decorator-props': {},
        'x-designable-id': 'un2g0q9c3s3',
        'x-index': 4
      },
      fgsesqrmapl: {
        type: 'string[]',
        title: '最后跟进时间',
        'x-decorator': 'FormItem',
        'x-component': 'DatePicker.RangePicker',
        'x-validator': [],
        'x-component-props': {},
        'x-decorator-props': {},
        'x-designable-id': 'fgsesqrmapl',
        'x-index': 5
      }
    },
    'x-designable-id': '8nsh4zhalp8'
  });

  return {
    schema
  };
};

export default usePageModel;
