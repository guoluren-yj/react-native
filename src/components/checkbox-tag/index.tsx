import type { RootState } from '@/store';
import { mergeTheme } from '@/theme';
import { Icon, Tag } from '@ant-design/react-native';
import type { TagProps } from '@ant-design/react-native';
import { View } from '@tarojs/components';
import Taro, { useLoad } from '@tarojs/taro';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

import usePropsValue from '@/utils/hooks/use-props-value';
import { pxTransformNumber } from '@/utils/tools';

import styles from './index.module.scss';

type ComponentProps = {
  value?: string[];
  defaultValue?: string[];
  options?: any[];
  isMultiple?: boolean;
  fieldName?: { keyName: string; valueName: string };
  metaValue?: string;
  payload?: Recordable;
  uiProps?: TagProps;
  onChange?: (value: string[]) => void;
};

const Component: React.FC<ComponentProps> = (props) => {
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);

  const {
    metaValue = '',
    isMultiple = false,
    fieldName = { keyName: 'dataValue', valueName: 'dataKey' },
    options = [],
    uiProps = {},
    onChange
  } = props;

  const [value, setValue] = usePropsValue({
    value: props.value,
    defaultValue: props.defaultValue || []
  });

  return (
    <View className={styles['component']}>
      {(options?.length ? options : fullDict[metaValue])?.map((item) => {
        return (
          <View className={styles['component__wrapper']} key={item[fieldName.valueName]}>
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
              selected={value.includes(item[fieldName.valueName])}
              onChange={(selected: boolean) => {
                let newValue: any = [];
                if (isMultiple) {
                  setValue((prev) => {
                    newValue = selected
                      ? [...prev, item[fieldName.valueName]]
                      : prev.filter((v) => v !== item[fieldName.valueName]);
                    return newValue;
                  });
                } else {
                  if (item[fieldName.valueName] === value[0]) {
                    newValue = [];
                    setValue(newValue);
                  } else {
                    newValue = [item[fieldName.valueName]];
                    setValue(newValue);
                  }
                }
                onChange?.([...newValue]);
              }}
              {...uiProps}
            >
              {item[fieldName.keyName]}
            </Tag>
            {value.includes(item[fieldName.valueName]) && (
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
