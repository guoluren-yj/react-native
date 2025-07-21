import { mergeTheme } from '@/theme';
import { Button, Icon, Input } from '@ant-design/react-native';
import type { InputProps } from '@ant-design/react-native';
import { ScrollView, Text, View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import React from 'react';

import usePropsValue from '@/utils/hooks/use-props-value';
import fetchApi from '@/utils/http';
import { pxTransformNumber } from '@/utils/tools';
import { getData, resetData } from '@/utils/transform';

import styles from './index.module.scss';

type ValueType = string;

type ComponentProps = {
  value?: ValueType;
  defaultValue?: ValueType;
  placeholder?: string;
  reqUrl?: string;
  reqField?: string;
  reqParams?: string;
  uiProps?: InputProps;
  onChange?: (value: ValueType) => void;
};

const Component: React.FC<ComponentProps> = (props) => {
  const { placeholder = '请输入', uiProps = {}, reqUrl = '', reqField = '', reqParams = {}, onChange } = props;

  const [value, setValue] = usePropsValue({
    value: props.value,
    defaultValue: props.defaultValue || ''
  });

  /** 查重 */
  const handleCheckDuplicate = async () => {
    try {
      const res = await fetchApi('POST', reqUrl, {
        [reqField]: value,
        ...reqParams
      });
      Taro.showToast({
        title: '未查询到相同客户',
        icon: 'none'
      });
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
          placeholder={placeholder}
          {...uiProps}
        />
      </View>
      <Text className={`${styles['component__btn']} text-link`} onClick={handleCheckDuplicate}>
        查重
      </Text>
    </View>
  );
};

export default Component;
