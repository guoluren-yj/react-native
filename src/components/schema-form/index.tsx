import { mergeTheme } from '@/theme';
import { Button, Form } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad } from '@tarojs/taro';
import React, { useState } from 'react';

import usePropsValue from '@/utils/hooks/use-props-value';
import { pxTransformNumber } from '@/utils/tools';

import CheckboxTag from '@/components/checkbox-tag';
import DatePickerRange from '@/components/date-picker-range';
import InputDuplicate from '@/components/input-duplicate';
import SelectTag from '@/components/select-tag';

import styles from './index.module.scss';

type ComponentProps = {
  defaultValue?: Recordable;
  schema: any;
  onChange?: (value: any) => void;
};

/** 不需要表单样式的组件 */
const noStyleComponents = ['Input.Duplicate'];

const Component: React.FC<ComponentProps> = (props) => {
  const { schema, onChange } = props;

  const [form] = Form.useForm();

  const [value, setValue] = usePropsValue({
    // value: props.value,
    defaultValue: props.defaultValue || {}
  });

  useLoad(() => {
    if (value) {
      form.setFieldsValue(value);
    }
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
      case 'Select':
        formComponent = <SelectTag componentProps={schemaRow['x-component-props']} />;
        break;
      case 'Input.Duplicate':
        formComponent = <InputDuplicate componentProps={schemaRow['x-component-props']} />;
        break;
      case 'DatePicker.RangePicker':
        formComponent = <DatePickerRange />;
        break;
    }

    return (
      <View key={schemaRow.name}>
        {!!schemaRow.title && schemaRow?.['x-component'] === 'FormGrid' && (
          <View className={`${styles['component__block-title']} text-tip px-32`}>{schemaRow.title}</View>
        )}
        {schemaRow?.['x-component'] === 'FormGrid' ? (
          formComponent
        ) : (
          <View className={noStyleComponents.includes(schemaRow?.['x-component']) ? 'line-bottom' : ''}>
            <Form.Item
              label={schemaRow.title}
              name={schemaRow.name}
              key={schemaRow.name}
              noStyle={noStyleComponents.includes(schemaRow?.['x-component'])}
            >
              {formComponent}
            </Form.Item>
          </View>
        )}
      </View>
    );
  };

  return (
    <View className={`${styles['component']}`}>
      <Form className={`${styles['component__form']}`} layout='horizontal' form={form}>
        {Object.keys(schema).map((key) => {
          return renderFormItem(schema[key]);
        })}
      </Form>

      <View className={`${styles['component__action']} line-top`}>
        <Button className='flex-1' style={{ borderRadius: 999 }} onPress={() => {}}>
          取消
        </Button>
        <View style={{ width: pxTransformNumber(24) }}></View>
        <Button className='flex-1' style={{ borderRadius: 999 }} type='primary' onPress={handleSubmit}>
          确定
        </Button>
      </View>
    </View>
  );
};

export default Component;
