import { Tag } from '@ant-design/react-native';
import { View } from '@tarojs/components';
import React from 'react';

import usePropsValue from '@/utils/hooks/use-props-value';
import '@/utils/tools';

import styles from './index.module.scss';

type ComponentProps = {
  value?: string[];
  defaultValue?: string[];
  options: { label: string; value: string }[];
  column?: number;
  onChange?: (value: string[]) => void;
};

const Page: React.FC<ComponentProps> = (props) => {
  const { options, column = 3, onChange } = props;

  const [value, setValue] = usePropsValue({
    value: props.value,
    defaultValue: props.defaultValue || []
  });

  return (
    <View className={styles['component']}>
      {options?.map((item) => {
        return (
          <Tag
            className={`${styles['componen__tag']}`}
            style={{ marginRight: 20, marginBottom: 20 }}
            key={item.value}
            selected={value.includes(item.value)}
            onChange={(selected: boolean) => {
              setValue((prev) => {
                const newValue = selected ? [...prev, item.value] : prev.filter((v) => v !== item.value);
                onChange?.([...newValue]);
                return newValue;
              });
            }}
          >
            {item.label}
          </Tag>
        );
      })}
    </View>
  );
};

export default Page;
