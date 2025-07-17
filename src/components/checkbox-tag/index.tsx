import { mergeTheme } from '@/theme';
import { Icon, Tag } from '@ant-design/react-native';
import { View } from '@tarojs/components';
import React from 'react';

import usePropsValue from '@/utils/hooks/use-props-value';
import { pxTransformNumber } from '@/utils/tools';

import styles from './index.module.scss';

type ComponentProps = {
  value?: string[];
  defaultValue?: string[];
  options: { label: string; value: string }[];
  onChange?: (value: string[]) => void;
};

const Component: React.FC<ComponentProps> = (props) => {
  const { options, onChange } = props;

  const [value, setValue] = usePropsValue({
    value: props.value,
    defaultValue: props.defaultValue || []
  });

  return (
    <View className={styles['component']}>
      {options?.map((item) => {
        return (
          <View className={styles['component__wrapper']} key={item.value}>
            <Tag
              styles={{
                normalText: {
                  color: mergeTheme.colorGray12,
                  fontSize: pxTransformNumber(28)
                },
                wrap: {
                  width: pxTransformNumber(216),
                  height: pxTransformNumber(74),
                  borderColor: mergeTheme.colorGray5,
                  borderRadius: pxTransformNumber(8)
                },
                activeText: {
                  fontSize: pxTransformNumber(28)
                },
                activeWrap: {
                  borderColor: mergeTheme.colorBrand1,
                  backgroundColor: mergeTheme.colorBrand1
                }
              }}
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
            {value.includes(item.value) && (
              <View className={styles['component__corner-mark']}>
                <View className={styles['component__corner-mark--bg']}></View>
                <Icon
                  className={styles['component__corner-mark--icon']}
                  style={{ fontSize: pxTransformNumber(14) }}
                  name='check'
                />
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
};

export default Component;
