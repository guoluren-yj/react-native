import { Button, Form } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad } from '@tarojs/taro';
import React, { useState } from 'react';

import usePropsValue from '@/utils/hooks/use-props-value';
import { pxTransformNumber } from '@/utils/tools';

import CheckboxTag from '@/components/checkbox-tag';
import DatePickerRange from '@/components/date-picker-range';
import SelectTag from '@/components/select-tag';

import styles from './index.module.scss';

type ComponentProps = {
  defaultValue?: Recordable;
  schema: API.Common.SchemaConfig[];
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

  const renderFormItem = (schemaRow: API.Common.SchemaConfig, parentSchema?: API.Common.SchemaConfig) => {
    let formComponent = null;
    switch (schemaRow['x-component']) {
      case 'FormGrid':
        formComponent = schemaRow?.properties?.map((item) => {
          return renderFormItem(item, schemaRow);
        });
        break;
      case 'Checkbox.Tag':
        formComponent = <CheckboxTag options={schemaRow.enum} />;
        break;
      case 'Select':
        formComponent = <SelectTag componentProps={schemaRow['x-component-props']} />;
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
      <Form
        className={`${styles['component__form']}`}
        styles={{
          Body: {
            borderTopWidth: 0,
            borderBottomWidth: 0
          }
        }}
        form={form}
      >
        {schema.map((item) => {
          return renderFormItem(item);
        })}
      </Form>

      <View className={`${styles['component__action']} line-top`}>
        <Button className='flex-1' style={{ borderRadius: 999 }} onPress={() => {}}>
          重置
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
