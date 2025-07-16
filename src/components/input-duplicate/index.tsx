import { mergeTheme } from '@/theme';
import { Button, Icon, Input } from '@ant-design/react-native';
import type { InputProps } from '@ant-design/react-native';
import { ScrollView, Text, View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import React from 'react';

import usePropsValue from '@/utils/hooks/use-props-value';
import { fetchApi } from '@/utils/http';
import { pxTransformNumber } from '@/utils/tools';
import { getData, resetData } from '@/utils/transform';

import styles from './index.module.scss';

type ValueType = string;

type ComponentProps = {
  componentProps?: InputProps & { payload: { reqUrl: string; reqParams: any } };
  value?: ValueType;
  defaultValue?: ValueType;
  onChange?: (value: ValueType) => void;
};

const Component: React.FC<ComponentProps> = (props) => {
  const { componentProps, onChange } = props;

  const { reqUrl = '', reqParams = {} } = componentProps?.payload ?? {};

  const [value, setValue] = usePropsValue({
    value: props.value,
    defaultValue: props.defaultValue || ''
  });

  /** 查重 */
  const handleCheckDuplicate = async () => {
    try {
      const res = await fetchApi('POST', reqUrl, reqParams);
    } catch (error) {
      console.info(error);
    }
  };

  return (
    <View className={styles['component']}>
      <View className={styles['component__value']}>
        <Input
          value={value}
          onChange={(e: any) => {
            onChange?.(e.target.value ?? '');
          }}
          {...{
            ...componentProps,
            payload: null
          }}
        />
      </View>
      <Text className={`${styles['component__btn']} text-link`} onClick={handleCheckDuplicate}>
        查重
      </Text>
    </View>
  );
};

export default Component;
