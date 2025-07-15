import { mergeTheme } from '@/theme';
import { Icon, Tag } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import React from 'react';

import usePropsValue from '@/utils/hooks/use-props-value';
import { pxTransformNumber } from '@/utils/tools';
import { getData, resetData } from '@/utils/transform';

import styles from './index.module.scss';

type ComponentProps = {
  title?: string;
  placeholder?: string;
  selectMode?: 'modal' | 'treeModal' | 'jump';
  selectPayload?: any;
  value?: { label: string; value: string }[];
  defaultValue?: { label: string; value: string }[];
  onChange?: (value: { label: string; value: string }[]) => void;
};

const Component: React.FC<ComponentProps> = (props) => {
  const { title = '', placeholder = '', selectMode = 'modal', selectPayload = {}, onChange } = props;

  const [value, setValue] = usePropsValue({
    value: props.value,
    defaultValue: props.defaultValue || []
  });

  useDidShow(() => {
    const newValue: any = getData('selectResult');
    if (newValue) {
      onChange?.(JSON.parse(JSON.stringify(newValue)));
      resetData('selectResult');
    }
  });

  return (
    <View className={styles['component']}>
      {!!title && (
        <Text className={`${styles['component__label']} text-subtitle`} numberOfLines={1}>
          {title}
        </Text>
      )}
      {value?.length === 0 ? (
        <View className={`${styles['component__placeholder']} text-placeholder`}>{placeholder}</View>
      ) : (
        <View
          className={styles['component__value']}
          onClick={() => {
            if (selectMode === 'jump' && selectPayload.jumpPage) {
              Taro.navigateTo({
                url: `${selectPayload.jumpPage}?${selectPayload.jumpQuery || ''}`
              });
            }
          }}
        >
          {value.map((item) => {
            return (
              <View className='mr-10' key={item.value}>
                <Tag
                  styles={{
                    text: {
                      color: mergeTheme.colorGray12,
                      fontSize: pxTransformNumber(28)
                    },
                    wrap: {
                      maxWidth: pxTransformNumber(300),
                      height: pxTransformNumber(64),
                      borderColor: mergeTheme.colorGray5,
                      borderRadius: pxTransformNumber(8),
                      paddingRight: pxTransformNumber(16)
                    }
                  }}
                  onChange={() => {
                    setValue((prev) => {
                      const newValue = prev.filter((v) => v.value !== item.value);
                      onChange?.([...newValue]);
                      return newValue;
                    });
                  }}
                >
                  <Text className='text-subtitle'>{item.label} </Text>
                  <Icon className='ml-20 fs-20' name='close' />
                </Tag>
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
};

export default Component;
