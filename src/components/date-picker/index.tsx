import { Button, DatePicker, Icon } from '@ant-design/react-native';
import type { DatePickerProps } from '@ant-design/react-native';
import { ScrollView, Text, View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import React from 'react';

import { mergeTheme } from '@/theme';
import { formatToDate } from '@/utils/date-util';
import usePropsValue from '@/utils/hooks/use-props-value';
import { pxTransformNumber } from '@/utils/tools';
import { getData, resetData } from '@/utils/transform';

import styles from './index.module.scss';

type ValueType = string;

type ComponentProps = {
  required?: boolean;
  className?: string;
  value?: ValueType;
  defaultValue?: ValueType;
  textAlign?: 'left' | 'right';
  minDate?: any;
  maxDate?: any;
  precision?: any;
  format?: any;
  uiProps?: DatePickerProps;
  placeholder?: string;
  onChange?: (value: ValueType) => void;
};

const Component: React.FC<ComponentProps> = (props) => {
  const { minDate, maxDate, precision, format, uiProps, textAlign = 'left', placeholder, onChange } = props;

  const [value, setValue] = usePropsValue<any>({
    value: props.value,
    defaultValue: props.defaultValue || ''
  });

  return (
    <View className={`${styles['component']}`}>
      <DatePicker
        precision={precision}
        minDate={minDate}
        maxDate={maxDate}
        format={format}
        value={value}
        onChange={(newValue: any) => {
          setValue(newValue);
          onChange?.(newValue);
        }}
        {...uiProps}
      >
        <View
          className={`${styles['component__value']} text-form-label ${textAlign ? styles['component__value--right'] : ''} ${value ? '' : 'text-placeholder'}`}
        >
          {value ? formatToDate(value, format as string) : placeholder || ''}
        </View>
      </DatePicker>
    </View>
  );
};

export default Component;
