import { mergeTheme } from '@/theme';
import { Button, Icon, Input } from '@ant-design/react-native';
import type { TextAreaProps } from '@ant-design/react-native';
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
  className?: string;
  value?: ValueType;
  defaultValue?: ValueType;
  title?: string;
} & TextAreaProps;

const Component: React.FC<ComponentProps> = (props) => {
  const { title, onChange } = props;

  const [value, setValue] = usePropsValue({
    value: props.value,
    defaultValue: props.defaultValue || ''
  });

  return (
    <View className={`${styles['component']}`}>
      {!!title && <View className='text-form-label px-32 pt-24'>{title}</View>}
      <Input.TextArea value={value} onChange={onChange} {...props}></Input.TextArea>
    </View>
  );
};

export default Component;
