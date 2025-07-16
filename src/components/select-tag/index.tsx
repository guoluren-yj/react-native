import { mergeTheme } from '@/theme';
import { Icon, Tag } from '@ant-design/react-native';
import { ScrollView, Text, View } from '@tarojs/components';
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
        <ScrollView
          scrollX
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
                  small
                  styles={{
                    normalText: {
                      color: mergeTheme.colorGray12,
                      fontSize: pxTransformNumber(28)
                    },
                    wrapSmall: {
                      height: pxTransformNumber(64),
                      borderColor: mergeTheme.colorGray5,
                      borderRadius: pxTransformNumber(8),
                      paddingLeft: pxTransformNumber(20),
                      paddingRight: pxTransformNumber(0)
                    }
                  }}
                >
                  <Text className='text-subtitle'>{item.label} </Text>
                  <View
                    className={styles['component__icon']}
                    onClick={() => {
                      setValue((prev) => {
                        const newValue = prev.filter((v) => v.value !== item.value);
                        onChange?.([...newValue]);
                        return newValue;
                      });
                    }}
                  >
                    <Icon className='ml-20 fs-20' name='close' />
                  </View>
                </Tag>
              </View>
            );
          })}
          <View style={{ width: pxTransformNumber(24) }}></View>
        </ScrollView>
      )}
    </View>
  );
};

export default Component;
