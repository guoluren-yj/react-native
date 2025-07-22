import { mergeTheme } from '@/theme';
import { Button, DatePicker, Form, Icon, Input, List, Switch } from '@ant-design/react-native';
import { ScrollView, Text, View } from '@tarojs/components';
import Taro, { useLoad } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';

import { formatToDateTime, getDateTiem } from '@/utils/date-util';
import usePropsValue from '@/utils/hooks/use-props-value';
import { pxTransformNumber } from '@/utils/tools';
import { NOT_NUMBER, NOT_NUMBER_AND_POINT } from '@/utils/validate';

import AreaPicker from '@/components/area-picker';
import CheckboxTag from '@/components/checkbox-tag';
import DatePickerRange from '@/components/date-picker-range';
import InputDuplicate from '@/components/input-duplicate';
import InputTextarea from '@/components/input-textarea';
import SelectTag from '@/components/select-tag';
import StarRating from '@/components/star-rating';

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

  useEffect(() => {
    if (props.defaultValue) {
      form.setFieldsValue(props.defaultValue);
    }
  }, [props.defaultValue]);

  /** 提交 */
  const handleSubmit = async () => {
    try {
      const res = await form.validateFields();
      console.log('resres', res);
      if (res) {
        onChange?.(res);
      }
    } catch (error) {
      console.info(error);
    }
  };

  /** 处理组件间显示隐藏依赖 */
  const middlewareReactionsVisible = (schemaRow: API.Common.SchemaConfig) => {
    const source = schemaRow['x-reactions']?.dependencies?.source;
    const property = schemaRow['x-reactions']?.dependencies?.property;
    const visible = schemaRow['x-reactions']?.fulfill?.state?.visible;
    if (visible && source && property) {
      const currentValue = property === 'value' ? form.getFieldValue(source) : null;
      return visible?.(currentValue) ? false : true;
    }
    return false;
  };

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

    // 等级
    if (schemaRow['x-component']?.includes('Select.Star') && !formComponent) {
      formComponent = <StarRating {...{ ...schemaRow['x-component-props'], ...schemaRow['ui-component-props'] }} />;
    }

    // 下拉 单选 多选 弹窗形式
    if (schemaRow['x-component']?.includes('Select') && !formComponent) {
      console.log('sysIdentityConfigIds===>', form.getFieldValue('sysIdentityConfigIds'));
      formComponent = (
        <SelectTag
          form={form}
          textAlign='right'
          noStyle
          name={schemaRow?.name}
          {...schemaRow['x-component-props']}
          uiProps={schemaRow['ui-component-props']}
          isMultiple={schemaRow['x-component']?.includes('Multi')}
        />
      );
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
          <List.Item
            style={{ height: pxTransformNumber(88), paddingRight: 0 }}
            styles={{
              Arrow: {
                color: mergeTheme.colorGray6,
                marginLeft: pxTransformNumber(6)
              },
              Line: {
                borderBottomWidth: 0
              }
            }}
            arrow='horizontal'
          />
        </DatePicker>
      );
    }

    // 查重输入
    if (schemaRow['x-component']?.includes('Input.Duplicate') && !formComponent) {
      formComponent = <InputDuplicate {...schemaRow['x-component-props']} uiProps={schemaRow['ui-component-props']} />;
    }

    // 多行文本
    if (schemaRow['x-component']?.includes('Input.TextArea') && !formComponent) {
      formComponent = (
        <InputTextarea
          title={schemaRow.title}
          className='line-bottom'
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
          inputStyle={{ textAlign: 'right' }}
          placeholder='请输入'
          maxLength={COMPONENT_TO_MAX_LENGTH[schemaRow['x-component']] || 0}
          {...{ ...schemaRow['x-component-props'], ...schemaRow['ui-component-props'] }}
        />
      );
    }

    // 开关
    if (schemaRow['x-component']?.includes('Switch') && !formComponent) {
      formComponent = (
        <Switch
          styles={{
            switch_unchecked: {
              backgroundColor: mergeTheme.colorGray4
            }
          }}
          {...{ ...schemaRow['x-component-props'], ...schemaRow['ui-component-props'] }}
        />
      );
    }

    // 区域
    if (schemaRow['x-component']?.includes('Picker.Area') && !formComponent) {
      formComponent = <AreaPicker {...{ ...schemaRow['x-component-props'], ...schemaRow['ui-component-props'] }} />;
    }

    return (
      <View key={schemaRow.name}>
        {!!schemaRow.title && schemaRow?.['x-component'] === 'FormGrid' && (
          <View className={`${styles['component__block-title']} text-tip`}>{schemaRow.title}</View>
        )}
        {schemaRow?.['x-component'] === 'FormGrid' ? (
          formComponent
        ) : (
          <View>
            <Form.Item
              styles={{
                Line: {
                  borderBottomColor: mergeTheme.colorWhite
                }
              }}
              shouldUpdate
            >
              {() => (
                <Form.Item
                  styles={{
                    Arrow: {
                      color: mergeTheme.colorGray6,
                      marginLeft: 0
                    },
                    Line: {
                      borderBottomColor: !!schemaRow?.['x-decorator-props']?.help
                        ? mergeTheme.colorWhite
                        : mergeTheme.colorGray4
                    },
                    error: {
                      textAlign: 'right'
                    }
                  }}
                  // dependencies={
                  //   schemaRow['x-reactions']?.dependencies?.source
                  //     ? [schemaRow['x-reactions']?.dependencies?.source]
                  //     : undefined
                  // }
                  label={schemaRow.title}
                  labelStyle={{
                    marginRight: pxTransformNumber(20)
                  }}
                  // layout={['Input.TextArea'].includes(schemaRow?.['x-component']) ? 'vertical' : 'horizontal'}
                  name={schemaRow.name}
                  key={schemaRow.name}
                  validateFirst
                  arrow={
                    (schemaRow['x-component']?.includes('Select') ||
                      schemaRow['x-component']?.includes('Picker.Area')) &&
                    schemaRow['x-component'] !== 'Select.Star'
                      ? 'horizontal'
                      : ''
                  }
                  rules={schemaRow['x-validator'] ?? []}
                  align='top'
                  noStyle={['Input.Duplicate', 'Input.TextArea']?.includes(schemaRow?.['x-component'])}
                  normalize={normalizeFn}
                  hidden={middlewareReactionsVisible(schemaRow) ?? false}
                  {...schemaRow?.['x-decorator-props']}
                  help={undefined}
                >
                  {formComponent}
                </Form.Item>
              )}
            </Form.Item>
            {!!schemaRow?.['x-decorator-props']?.help && !middlewareReactionsVisible(schemaRow) && (
              <View className='text-hint pl-32 mb-20'>{schemaRow['x-decorator-props'].help}</View>
            )}
          </View>
        )}
      </View>
    );
  };

  return (
    <View className={`${styles['component']}`}>
      <ScrollView>
        <Form className={`${styles['component__form']}`} layout='horizontal' form={form}>
          {schema?.map((item) => {
            return renderFormItem(item);
          })}
        </Form>
      </ScrollView>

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
