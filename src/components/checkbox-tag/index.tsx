import { Icon, Tag } from '@ant-design/react-native';
import type { TagProps } from '@ant-design/react-native';
import { View } from '@tarojs/components';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { mergeTheme } from '@/theme';
import usePropsValue from '@/utils/hooks/use-props-value';
import { pxTransformNumber } from '@/utils/tools';

import styles from './index.module.scss';

type ComponentProps = {
  value?: string[];
  defaultValue?: string[];
  options?: any[];
  isMultiple?: boolean;
  allKey?: string;
  fieldName?: { keyName: any; valueName: any };
  metaValue?: string;
  payload?: Recordable;
  uiProps?: TagProps;
  onChange?: (value: string[]) => void;
};

const Component: React.FC<ComponentProps> = (props) => {
  const { t } = useTranslation(['components', 'common']);
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);

  const {
    metaValue = '',
    isMultiple = false,
    allKey = '-1',
    fieldName = { keyName: 'dataValue', valueName: 'dataKey' },
    options = [],
    uiProps = {},
    onChange
  } = props;

  const [value, setValue] = usePropsValue({
    value: props.value,
    defaultValue: props.defaultValue || []
  });

  const mergeOptions = useMemo(() => {
    const newOptions = options.length ? options : fullDict[metaValue];
    if (allKey && Array.isArray(newOptions)) {
      return [
        {
          [fieldName.keyName]: t('checkboxTag.all'),
          [fieldName.valueName]: allKey
        },
        ...newOptions
      ];
    }
    return newOptions ?? [];
  }, [options, fullDict, metaValue]);

  const handleChange = (selected: boolean, item: any[]) => {
    if (item[fieldName.valueName] === allKey) {
      if (selected) {
        onChange?.([allKey]);
        setValue([allKey]);
      } else {
        onChange?.([]);
        setValue([]);
      }
      return;
    }
    let newValue: any = [];
    if (isMultiple) {
      if (selected) {
        setValue((prev) => {
          newValue = [...prev, item[fieldName.valueName]]?.filter((v) => v !== allKey);
          return newValue;
        });
        onChange?.([...newValue]);
      } else {
        setValue((prev) => {
          newValue = prev?.filter((v) => v !== item[fieldName.valueName]);
          return newValue;
        });
        onChange?.([...newValue]);
      }
    } else {
      if (selected) {
        newValue = [item[fieldName.valueName]];
        setValue(newValue);
        onChange?.([...newValue]);
      } else {
        setValue([]);
        onChange?.([]);
      }
    }
  };

  return (
    <View className={styles['component']}>
      {mergeOptions?.map((item) => {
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
                  color: mergeTheme.brand_primary,
                  fontSize: pxTransformNumber(28)
                },
                activeWrap: {
                  borderColor: `${mergeTheme.brand_primary}22`,
                  backgroundColor: `${mergeTheme.brand_primary}22`
                }
              }}
              selected={value.includes(item[fieldName.valueName])}
              onChange={(selected: boolean) => {
                handleChange(selected, item);
              }}
              {...uiProps}
            >
              {item[fieldName.keyName]}
            </Tag>
            {value.includes(item[fieldName.valueName]) && (
              <View className={styles['component__corner-mark']}>
                <View
                  className={styles['component__corner-mark--bg']}
                  style={{
                    borderBottomColor: mergeTheme.brand_primary
                  }}
                ></View>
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
