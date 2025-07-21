import { Button, DatePicker, Form, Input, List } from '@ant-design/react-native';
import { ScrollView, Text, View } from '@tarojs/components';
import Taro, { useLoad } from '@tarojs/taro';
import React, { useRef } from 'react';

import { getDateTiem } from '@/utils/date-util';
import usePropsValue from '@/utils/hooks/use-props-value';
import { pxTransformNumber } from '@/utils/tools';
import { NOT_NUMBER, NOT_NUMBER_AND_POINT } from '@/utils/validate';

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
  const needFormatField = useRef<any>({});
  const [value, setValue] = usePropsValue({
    // value: props.value,
    defaultValue: props.defaultValue || {}
  });

  useLoad(() => {
    getNeedFormatField();
    if (value) {
      form.setFieldsValue(value);
    }
  });

  /** 提取需要格式化数据的字段 */
  const getNeedFormatField = () => {
    schema.forEach((item) => {
      if (item['x-component'] === 'DatePicker.RangePicker') {
        needFormatField.current[item.name] = (key: string, data: any, result: any) => {
          if (data) {
            result[`${key}Start`] = result[0] || '';
            result[`${key}End`] = result[1] || '';
          }
        };
      }
    });
  };

  /** 提交 */
  const handleSubmit = async () => {
    try {
      const res = await form.validateFields();
      if (res) {
        const newValue = { ...res };
        Object.keys(needFormatField.current).forEach((key) => {
          needFormatField.current[key](key, newValue[key], newValue);
        });
        onChange?.(res);
      }
    } catch (error) {
      console.info(error);
    }
  };

  // 区间标题
  const renderFormItem = (schemaRow: API.Common.SchemaConfig, parentSchema?: API.Common.SchemaConfig) => {
    let formComponent = null;
    let normalizeFn = (currentValue: any) => {
      return currentValue;
    };

    // 区块组件
    if (schemaRow['x-component']?.includes('FormGrid') && !formComponent) {
      formComponent = schemaRow?.properties?.map((item) => {
        return renderFormItem(item, schemaRow);
      });
    }

    // 下拉 单选 多选 标签形式
    if (schemaRow['x-component']?.includes('Checkbox.Tag') && !formComponent) {
      formComponent = (
        <CheckboxTag
          {...schemaRow['x-component-props']}
          uiProps={schemaRow['ui-component-props']}
          options={schemaRow.enum || schemaRow['x-component-props']?.enum}
          isMultiple={schemaRow['x-component']?.includes('Multi')}
        />
      );
    }

    // 下拉 单选 多选 弹窗形式
    if (schemaRow['x-component']?.includes('Select') && !formComponent) {
      formComponent = (
        <SelectTag
          {...schemaRow['x-component-props']}
          name={schemaRow?.name}
          uiProps={schemaRow['ui-component-props']}
          isMultiple={schemaRow['x-component']?.includes('Multi')}
        />
      );
    }

    // 日期区间
    if (schemaRow['x-component']?.includes('DatePicker.RangePicker') && !formComponent) {
      formComponent = <DatePickerRange {...schemaRow['x-component-props']} uiProps={schemaRow['ui-component-props']} />;
    }

    // 时间 日期
    if (schemaRow['x-component']?.includes('DatePicker') && !formComponent) {
      const COMPONENT_TO_PRECISION: any = {
        'DatePicker.Time': 'second'
      };
      const QUICK_TO_TIME: any = {
        Today: getDateTiem()
      };

      formComponent = (
        <DatePicker
          precision={COMPONENT_TO_PRECISION[schemaRow['x-component']] || 'day'}
          minDate={
            schemaRow['x-component-props']?.minDate
              ? getDateTiem(schemaRow['x-component-props']?.minDate)
              : QUICK_TO_TIME[schemaRow['x-component-props']?.minDateQuick]
          }
          maxDate={
            schemaRow['x-component-props']?.maxDate
              ? getDateTiem(schemaRow['x-component-props']?.maxDate)
              : QUICK_TO_TIME[schemaRow['x-component-props']?.maxDateQuick]
          }
          {...{ ...schemaRow['x-component-props'], ...schemaRow['ui-component-props'] }}
        >
          <List.Item className='border-outline rounded-12' style={{ height: pxTransformNumber(88) }}></List.Item>
        </DatePicker>
      );
    }

    // 多行文本
    if (schemaRow['x-component']?.includes('Input.TextArea') && !formComponent) {
      formComponent = (
        <Input.TextArea
          className='border-outline rounded-12'
          style={{
            paddingTop: pxTransformNumber(10),
            paddingLeft: pxTransformNumber(20),
            paddingRight: pxTransformNumber(20)
          }}
          placeholder='请输入'
          rows={5}
          {...{ ...schemaRow['x-component-props'], ...schemaRow['ui-component-props'] }}
        />
      );
    }

    // 单行文本
    if (schemaRow['x-component']?.includes('Input') && !formComponent) {
      const COMPONENT_TO_TYPE: any = {
        'Input.Phone': 'number',
        'Input.Integer': 'number',
        'Input.Decimals': 'number'
      };
      const COMPONENT_TO_MAX_LENGTH: any = {
        'Input.Phone': 11
      };
      if (schemaRow['x-component'] === 'Input.Integer') {
        normalizeFn = (currentValue) => {
          return currentValue.replace(NOT_NUMBER, '');
        };
      }

      if (schemaRow['x-component'] === 'Input.Decimals') {
        normalizeFn = (currentValue) => {
          return currentValue.replace(NOT_NUMBER_AND_POINT, '');
        };
      }
      formComponent = (
        <Input
          type={COMPONENT_TO_TYPE[schemaRow['x-component']] || 'text'}
          className='border-outline rounded-12'
          placeholder='请输入'
          maxLength={COMPONENT_TO_MAX_LENGTH[schemaRow['x-component']] || 0}
          {...{ ...schemaRow['x-component-props'], ...schemaRow['ui-component-props'] }}
        />
      );
    }

    return (
      <View
        className={`${schemaRow?.['x-component'] === 'FormGrid' ? '' : schemaRow['x-component']?.includes('Checkbox.Tag') ? 'mb-28' : 'mb-40'}`}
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
              paddingRight: schemaRow?.['x-component']?.includes('Checkbox.Tag') ? 0 : pxTransformNumber(32)
            }}
          >
            <Form.Item
              label={schemaRow.title}
              name={schemaRow.name}
              key={schemaRow.name}
              noStyle
              normalize={normalizeFn}
              {...schemaRow?.['x-decorator-props']}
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
      <ScrollView>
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
      </ScrollView>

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
