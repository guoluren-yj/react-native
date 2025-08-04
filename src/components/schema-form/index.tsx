import { Button, DatePicker, Form, Input, List, Switch } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad } from '@tarojs/taro';
import { useDebounceFn } from 'ahooks';
import React, { forwardRef, useEffect, useImperativeHandle, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, ScrollView } from 'react-native';

import { mergeTheme } from '@/theme';
import { DATE_FORMAT, DATE_TIME_FORMAT, DATE_TIME_MINUTE_FORMAT, getDateTiem } from '@/utils/date-util';
import useWindowInfo from '@/utils/hooks/use-window-info';
import { pxTransformNumber } from '@/utils/tools';
import { NOT_NUMBER, NOT_NUMBER_AND_POINT } from '@/utils/validate';

import AreaPicker from '@/components/area-picker';
import InputDuplicate from '@/components/input-duplicate';
import InputTextarea from '@/components/input-textarea';
import SelectTag from '@/components/select-tag';
import StarRating from '@/components/star-rating';
import UploadButton from '@/components/upload/upload-button';

import styles from './index.module.scss';

type ComponentProps = {
  defaultValue?: Recordable;
  schema: API.Common.SchemaConfig[];
  hideBlock?: boolean;
  onChange?: (value: any) => void;
  onValuesChange?: (changedValues: any, allValues: any) => void;
};

const Component = forwardRef((props: ComponentProps, refs: any) => {
  const { t } = useTranslation(['clue', 'common']);
  const { safeBottom } = useWindowInfo();

  const { defaultValue, hideBlock = false, schema, onChange, onValuesChange } = props;

  const [form] = Form.useForm();
  const [needFilterField, setNeedFilterField] = useState<any>([]);

  useImperativeHandle(
    refs,
    () => ({
      setFieldValue: form.setFieldValue,
      setFieldsValue: form.setFieldsValue
    }),
    [form]
  );

  useEffect(() => {
    if (defaultValue) {
      form.setFieldsValue(defaultValue);
    }
  }, [defaultValue]);

  const fieldDep = useMemo(() => {
    const depMap: any = {};
    schema?.forEach((item) => {
      item?.properties?.forEach((sub) => {
        const deepName = sub['x-reactions']?.dependencies?.source;
        if (deepName) {
          depMap[deepName] = [
            ...(depMap[deepName] || []),
            {
              fieldCode: sub.name,
              dependencies: sub['x-reactions']?.dependencies ?? {},
              fulfill: sub['x-reactions']?.fulfill ?? {}
            }
          ];
        }
      });
    });
    return depMap;
  }, [schema]);

  /** 计算依赖结果 */
  const caclDep = (hasChange: boolean, fieldCode: number | string, curValue: any) => {
    if (hasChange && fieldDep[fieldCode]) {
      fieldDep[fieldCode].forEach((deepItem: any) => {
        if (deepItem?.fulfill?.state?.visible) {
          const isVisible = deepItem?.fulfill?.state?.visible?.(curValue);
          setNeedFilterField((oldValue: any) => {
            return isVisible
              ? oldValue.filter((oldValueItem: any) => oldValueItem === deepItem.fieldCode)
              : [...oldValue, deepItem.fieldCode];
          });
        }
      });
    }
  };

  useEffect(() => {
    const deps = Object.keys(fieldDep) ?? [];
    if (deps.length) {
      deps.forEach((item) => {
        caclDep(true, item, defaultValue?.[item]);
      });
    }
  }, [fieldDep, defaultValue]);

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

  const { run } = useDebounceFn(handleSubmit, {
    wait: 300
  });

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
    if (needFilterField.includes(schemaRow.name)) {
      return null;
    }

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
        'DatePicker.Time': 'minute'
      };
      const QUICK_TO_TIME: any = {
        Today: getDateTiem()
      };

      const FORMAT_MAP: any = {
        day: DATE_FORMAT,
        minute: DATE_TIME_MINUTE_FORMAT,
        second: DATE_TIME_FORMAT
      };

      const precision =
        schemaRow['x-component-props']?.precision || COMPONENT_TO_PRECISION[schemaRow['x-component']] || 'day';

      formComponent = (
        <DatePicker
          precision={precision}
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
          format={FORMAT_MAP[precision]}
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
            // arrow='horizontal'
          />
        </DatePicker>
      );
    }

    // 查重输入
    if (schemaRow['x-component']?.includes('Input.Duplicate') && !formComponent) {
      normalizeFn = (currentValue: any) => {
        return currentValue?.trim() ?? '';
      };
      formComponent = <InputDuplicate {...schemaRow['x-component-props']} uiProps={schemaRow['ui-component-props']} />;
    }

    // 多行文本
    if (schemaRow['x-component']?.includes('Input.TextArea') && !formComponent) {
      normalizeFn = (currentValue: any) => {
        return currentValue?.trim() ?? '';
      };
      formComponent = (
        <InputTextarea
          title={schemaRow.title}
          className='line-bottom'
          style={{
            paddingTop: pxTransformNumber(10),
            paddingLeft: pxTransformNumber(20),
            paddingRight: pxTransformNumber(20)
          }}
          placeholder={t('common:schema.input.placeholder')}
          required={schemaRow['x-validator']?.some((item) => item.required)}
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
      normalizeFn = (currentValue: any) => {
        return currentValue?.trim() ?? '';
      };
      if (schemaRow['x-component'] === 'Input.Integer') {
        normalizeFn = (currentValue) => {
          return currentValue.replace(NOT_NUMBER, '')?.trim() ?? '';
        };
      }

      if (schemaRow['x-component'] === 'Input.Decimals') {
        normalizeFn = (currentValue) => {
          return currentValue.replace(NOT_NUMBER_AND_POINT, '')?.trim() ?? '';
        };
      }
      formComponent = (
        <Input
          type={COMPONENT_TO_TYPE[schemaRow['x-component']] || 'text'}
          inputStyle={{ textAlign: 'right' }}
          placeholder={t('common:schema.input.placeholder')}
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

    // 上传
    if (schemaRow['x-component']?.includes('Upload') && !formComponent) {
      formComponent = <UploadButton {...{ ...schemaRow['x-component-props'], ...schemaRow['ui-component-props'] }} />;
    }

    return (
      <View key={schemaRow.name}>
        {!!schemaRow.title && schemaRow?.['x-component'] === 'FormGrid' && !hideBlock && (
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
              shouldUpdate={(prevValues, curValues) => {
                const hasChange = prevValues[schemaRow.name] !== curValues[schemaRow.name];
                caclDep(hasChange, schemaRow.name, curValues[schemaRow.name]);
                return hasChange;
              }}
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
                  label={schemaRow.title}
                  labelStyle={{
                    marginRight: pxTransformNumber(20),
                    color: schemaRow['x-component-props']?.disabled ? mergeTheme.colorGray6 : mergeTheme.colorGray10
                  }}
                  // layout={['Input.TextArea'].includes(schemaRow?.['x-component']) ? 'vertical' : 'horizontal'}
                  name={schemaRow.name}
                  key={schemaRow.name}
                  validateFirst
                  // arrow={
                  //   (schemaRow['x-component']?.includes('Select') ||
                  //     schemaRow['x-component']?.includes('Picker.Area')) &&
                  //   schemaRow['x-component'] !== 'Select.Star'
                  //     ? 'horizontal'
                  //     : ''
                  // }
                  rules={schemaRow['x-validator'] ?? []}
                  align='top'
                  multipleLine
                  noStyle={['Input.Duplicate', 'Input.TextArea']?.includes(schemaRow?.['x-component'])}
                  normalize={normalizeFn}
                  {...schemaRow?.['x-decorator-props']}
                  help={undefined}
                >
                  {formComponent}
                </Form.Item>
              )}
            </Form.Item>
            {!!schemaRow?.['x-decorator-props']?.help && !middlewareReactionsVisible(schemaRow) && (
              <View
                className='text-hint mb-20 line-bottom'
                style={{
                  marginLeft: pxTransformNumber(30),
                  marginRight: pxTransformNumber(30),
                  paddingRight: pxTransformNumber(34),
                  paddingLeft: pxTransformNumber(34),
                  paddingBottom: pxTransformNumber(20),
                  textAlign: schemaRow?.['x-decorator-props']?.helpAlign === 'right' ? 'right' : 'left'
                }}
              >
                {schemaRow['x-decorator-props'].help}
              </View>
            )}
          </View>
        )}
      </View>
    );
  };

  return (
    <View className={`${styles['component']}`}>
      <KeyboardAvoidingView behavior='padding' keyboardVerticalOffset={pxTransformNumber(300)}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Form
            style={{ height: '100%' }}
            className={`${styles['component__form']}`}
            layout='horizontal'
            form={form}
            onValuesChange={(changedValues, allValues) => {
              onValuesChange?.(changedValues, allValues);
            }}
          >
            {schema?.map((item) => {
              return renderFormItem(item);
            })}
          </Form>
        </ScrollView>
      </KeyboardAvoidingView>

      <View
        className={`${styles['component__action']} line-top`}
        style={{
          paddingBottom: safeBottom
        }}
      >
        <Button
          className='flex-1'
          style={{ borderRadius: 999 }}
          onPress={() => {
            Taro.showModal({
              title: t('common:message.exitConfirmation'),
              content: t('common:modalContent.exitEdit'),
              confirmColor: mergeTheme.brand_primary,
              success: async (res) => {
                if (res.confirm) {
                  Taro.navigateBack();
                }
              }
            });
          }}
        >
          {t('common:button.cancel')}
        </Button>
        <View style={{ width: pxTransformNumber(24) }}></View>
        <Button className='flex-1' style={{ borderRadius: 999 }} type='primary' onPress={run}>
          {t('common:button.confirm')}
        </Button>
      </View>
    </View>
  );
});

export default Component;
