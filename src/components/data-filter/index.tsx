import { Button, Form } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import { useLoad } from '@tarojs/taro';
import React, { useState } from 'react';

import { pxTransformNumber } from '@/utils/tools';

import CheckboxTag from '@/components/checkbox-tag';
import DatePickerRange from '@/components/date-picker-range';
import SelectTag from '@/components/select-tag';

import styles from './index.module.scss';

type ComponentProps = {
  onChange?: (value: any) => void;
};

const Component: React.FC<ComponentProps> = (props) => {
  const { onChange } = props;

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

  useLoad(() => {
    form.setFieldValue('belongerPersonnel', [
      { label: '张三1', value: 'zhangsan1' },
      { label: '张三2', value: 'zhangsan2' },
      { label: '张三3', value: 'zhangsan3' },
      { label: '张三4', value: 'zhangsan4' }
    ]);
  });

  /** 提交 */
  const handleSubmit = async () => {
    try {
      const res = await form.validateFields();
      if (res) {
        onChange?.(res);
      }
    } catch (error) {
      console.info(error);
    }
  };

  const renderFormItem = (schemaRow: any, parentSchema?: any) => {
    let formComponent = null;
    switch (schemaRow['x-component']) {
      case 'FormGrid':
        formComponent = Object.keys(schemaRow.properties).map((key) => {
          return renderFormItem(schemaRow.properties[key], schemaRow);
        });
        break;
      case 'Checkbox.Tag':
        formComponent = <CheckboxTag options={schemaRow.enum} />;
        break;
      case 'Pick':
        formComponent = <SelectTag title={schemaRow.title} {...schemaRow['x-component-props']} />;
        break;
      case 'DatePicker.RangePicker':
        formComponent = <DatePickerRange />;
        break;
    }

    return (
      <View
        className={`${schemaRow?.['x-component'] === 'FormGrid' ? '' : ['Checkbox.Tag'].includes(schemaRow['x-component']) ? 'mb-28' : 'mb-40'}`}
        key={schemaRow.name}
      >
        {!!schemaRow.title && parentSchema?.['x-component'] !== 'FormGrid' && (
          <Text className='text-subtitle mb-20 px-32'>{schemaRow.title}</Text>
        )}
        {schemaRow?.['x-component'] === 'FormGrid' ? (
          formComponent
        ) : (
          <View
            style={{
              paddingLeft: pxTransformNumber(32),
              paddingRight: ['Checkbox.Tag'].includes(schemaRow['x-component']) ? 0 : pxTransformNumber(32)
            }}
          >
            <Form.Item label={schemaRow.title} name={schemaRow.name} key={schemaRow.name} noStyle>
              {formComponent}
            </Form.Item>
          </View>
        )}
      </View>
    );
  };

  return (
    <View className={`${styles['component']}`}>
      <Form className={`${styles['component__form']}`} form={form}>
        {Object.keys(schema).map((key) => {
          return renderFormItem(schema[key]);
        })}
      </Form>

      <View className={`${styles['component__action']} line-top`}>
        <Button className='flex-1' style={{ borderRadius: 999, height: pxTransformNumber(80) }} onPress={() => {}}>
          重置
        </Button>
        <View style={{ width: pxTransformNumber(24) }}></View>
        <Button
          className='flex-1'
          style={{ borderRadius: 999, height: pxTransformNumber(80) }}
          type='primary'
          onPress={handleSubmit}
        >
          确定
        </Button>
      </View>
    </View>
  );
};

export default Component;
