import { Form } from '@ant-design/react-native';
import { View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useState } from 'react';

const usePageModel = () => {
  const [form] = Form.useForm();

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
      title: '归属人员',
      'x-decorator': 'FormItem',
      'x-component': 'Select',
      'x-validator': [],
      'x-component-props': {},
      'x-decorator-props': {},
      'x-designable-id': 'xfzg88gu46e',
      'x-index': 3,
      name: 'belonger'
    },
    department: {
      title: '归属人部门',
      'x-decorator': 'FormItem',
      'x-component': 'Select',
      'x-validator': [],
      'x-component-props': {},
      'x-decorator-props': {},
      'x-designable-id': 'un2g0q9c3s3',
      'x-index': 4,
      name: 'department'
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

  return {
    form,
    schema
  };
};

export default usePageModel;
