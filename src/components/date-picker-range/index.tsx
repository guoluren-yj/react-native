import { DatePicker, Icon } from '@ant-design/react-native';
import type { DatePickerProps } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { mergeTheme } from '@/theme';
import { formatToDate } from '@/utils/date-util';
import usePropsValue from '@/utils/hooks/use-props-value';
import { pxTransformNumber } from '@/utils/tools';
import { getData, resetData } from '@/utils/transform';

import styles from './index.module.scss';

type ComponentProps = {
  value?: any[];
  defaultValue?: any[];
  placeholder?: string[];
  uiProps?: {
    min?: DatePickerProps;
    max?: DatePickerProps;
  };
  onChange?: (value: any[]) => void;
};

const Component: React.FC<ComponentProps> = (props) => {
  const { t } = useTranslation(['components', 'common']);
  const {
    uiProps = { min: {}, max: {} },
    placeholder = [t('components:datePickerRange.startTime'), t('components:datePickerRange.endTime')],
    onChange
  } = props;

  const [value, setValue] = usePropsValue({
    value: props.value,
    defaultValue: props.defaultValue || []
  });

  return (
    <View className={styles['component']}>
      <View className={styles['component__value']}>
        <View style={{ width: '50%' }}>
          <DatePicker
            value={value[0]}
            precision='day'
            format='YYYY-MM-DD'
            {...uiProps?.min}
            onChange={(date) => {
              onChange?.([formatToDate(date), value[1]]);
            }}
          >
            {value[0] != null ? (
              <View className={styles['component__value-text']}>{formatToDate(value[0])}</View>
            ) : (
              <View className={`${styles['component__placeholder']} text-placeholder`}>{placeholder[0]}</View>
            )}
          </DatePicker>
        </View>
        <View className={styles['component__value-gap']}>-</View>
        <View style={{ width: '50%' }}>
          <DatePicker
            value={value[1]}
            precision='day'
            format='YYYY-MM-DD'
            {...uiProps?.max}
            onChange={(date) => {
              onChange?.([value[0], formatToDate(date)]);
            }}
          >
            {value[1] != null ? (
              <View className={styles['component__value-text']}>{formatToDate(value[1])}</View>
            ) : (
              <View className={`${styles['component__placeholder']} text-placeholder`}>{placeholder[1]}</View>
            )}
          </DatePicker>
        </View>
      </View>
      <View className={styles['component__icon']}>
        <Icon className='fs-32' name='clock-circle' />
      </View>
    </View>
  );
};

export default Component;
