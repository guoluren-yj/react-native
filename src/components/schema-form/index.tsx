import { mergeTheme } from '@/theme';
import { Button, DatePicker, Form, Icon, Input, List, Switch } from '@ant-design/react-native';
import { ScrollView, Text, View } from '@tarojs/components';
import Taro, { useLoad } from '@tarojs/taro';
import React, { useState } from 'react';

import { formatToDateTime } from '@/utils/date-util';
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
        formComponent = (
          <SelectTag
            noStyle
            textAlign='right'
            options={schemaRow['x-component-props']?.enum}
            componentProps={schemaRow['x-component-props']}
          />
        );
        break;
      case 'Input.Duplicate':
        formComponent = <InputDuplicate componentProps={schemaRow['x-component-props']} />;
        break;
      case 'DatePicker.RangePicker':
        formComponent = <DatePickerRange />;
        break;
      case 'DatePicker':
        formComponent = (
          <DatePicker precision='day' {...{ ...schemaRow['x-component-props'], payload: null }}>
            <View>
              {form.getFieldValue(schemaRow.name)
                ? formatToDateTime(form.getFieldValue(schemaRow.name))
                : schemaRow['x-component-props'].placeholder}
            </View>
          </DatePicker>
        );
        break;
      case 'Input':
        formComponent = <Input {...{ ...schemaRow['x-component-props'], payload: null }} textAlign='right' />;
        break;
      case 'Switch':
        formComponent = <Switch value {...{ ...schemaRow['x-component-props'], payload: null }} />;
        break;
      case 'Input.TextArea':
        formComponent = (
          <Input.TextArea
            style={{
              paddingTop: pxTransformNumber(10),
              paddingLeft: pxTransformNumber(20),
              paddingRight: pxTransformNumber(20)
            }}
            rows={5}
            {...{ ...schemaRow['x-component-props'], payload: null }}
          />
        );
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
          <View className={`${styles['component__item-wrapper']} line-bottom`}>
            <View className='flex-1'>
              <Form.Item
                label={schemaRow.title}
                name={schemaRow.name}
                key={schemaRow.name}
                noStyle={['Input.Duplicate', 'Input.TextArea'].includes(schemaRow?.['x-component'])}
              >
                {formComponent}
              </Form.Item>
            </View>
            {['Select', 'DatePicker'].includes(schemaRow['x-component']) && (
              <Icon className='text-placeholder' style={{ fontSize: pxTransformNumber(36) }} name='right' />
            )}
          </View>
        )}
      </View>
    );
  };

  return (
    <View className={`${styles['component']}`}>
      <View className='h-full'>
        <ScrollView>
          <Form className={`${styles['component__form']}`} layout='horizontal' form={form}>
            {Object.keys(schema).map((key) => {
              return renderFormItem(schema[key]);
            })}
          </Form>
        </ScrollView>
      </View>

      <View style={{ height: pxTransformNumber(120) }}></View>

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
