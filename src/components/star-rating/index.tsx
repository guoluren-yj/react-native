import { Icon } from '@ant-design/react-native';
import { View } from '@tarojs/components';
import React from 'react';

import usePropsValue from '@/utils/hooks/use-props-value';

import styles from './index.module.scss';

type ComponentProps = {
  value?: number;
  defaultValue?: number;
  disabled?: boolean;
  onChange?: (value: number) => void;
};
const arr = [...new Array(5)];

const Component: React.FC<ComponentProps> = (props) => {
  const { onChange, disabled } = props;

  const [value, setValue] = usePropsValue({
    value: props.value,
    defaultValue: props.defaultValue || 0
  });

  return (
    <View className={`${styles['component']} flex-right`}>
      {arr.map((item, index: number) => {
        return (
          <View
            key={index}
            className={styles['component__start']}
            onClick={() => {
              if (!disabled) {
                const number: number = index + 1;
                setValue(number);
                onChange?.(number);
              }
            }}
          >
            <Icon
              name='star'
              color={index < value ? '#FFD24A' : '#E5E5E5'}
              className={styles['component__start-icon']}
            />
          </View>
        );
      })}
    </View>
  );
};

export default Component;
