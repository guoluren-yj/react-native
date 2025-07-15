import { Checkbox, Form } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import React, { useState } from 'react';

import CheckboxTag from '@/components/checkbox-tag';

import styles from './index.module.scss';

const Page: React.FC = () => {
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

  const renderFormItem = (schemaRow: any) => {
    let formComponent = null;
    switch (schemaRow['x-component']) {
      case 'Checkbox.Tag':
        formComponent = (
          <CheckboxTag
            // value={form.getFieldValue(schemaRow.name)}
            options={schemaRow.enum}
            // onChange={(value) => {
            //   form.setFieldValue(schemaRow.name, value);
            // }}
          />
        );
        break;
      case 'Select':
        // formComponent = <Select options={schemaRow.enum} />;

        break;
    }

    return (
      <Form.Item label={schemaRow.title} name={schemaRow.name} key={schemaRow.name} noStyle>
        <Text className='text-subtitle mb-20 px-32'>{schemaRow.title}</Text>
        <View className={`${['Checkbox.Tag'].includes(schemaRow['x-component']) ? 'pl-32' : 'px-32'}`}>
          {formComponent}
        </View>
      </Form.Item>
    );
  };

  return (
    <View className={`${styles['component']}`}>
      <Form className={`${styles['component__form']}`} form={form}>
        {Object.keys(schema).map((key) => {
          return renderFormItem(schema[key]);
        })}
      </Form>
    </View>
  );
};

export default Page;
