import { mergeTheme } from '@/theme';
import { Icon, Tag } from '@ant-design/react-native';
import type { TagProps } from '@ant-design/react-native';
import { ScrollView, Text, View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import React, { useState } from 'react';

import usePropsValue from '@/utils/hooks/use-props-value';
import { pxTransformNumber } from '@/utils/tools';
import { getData, resetData, setData } from '@/utils/transform';

import ModalPopupSelect from '@/components/modal-popup-select';

import styles from './index.module.scss';

type ValueType = Recordable[];

type ComponentProps = {
  textAlign?: 'left' | 'right';
  noStyle?: boolean;
  options?: ValueType;
  componentProps?: TagProps & {
    placeholder?: string;
    payload?: {
      fieldName?: { keyName: string; valueName: string };
      title?: string;
      placeholder?: string;
      selectMode?: 'modal' | 'treeModal' | 'jump';
      selectConfig?: Recordable & { url: string };
    };
  };
  value?: ValueType;
  defaultValue?: ValueType;
  onChange?: (value: ValueType) => void;
};

const Component: React.FC<ComponentProps> = (props) => {
  const { options = [], noStyle = false, textAlign = 'left', componentProps, onChange } = props;
  const { placeholder = '' } = componentProps ?? {};
  const {
    title = '',
    selectMode = 'modal',
    selectConfig,
    fieldName = { keyName: 'dataValue', valueName: 'dataKey' }
  } = componentProps?.payload ?? {};

  const [value, setValue] = usePropsValue({
    value: props.value,
    defaultValue: props.defaultValue || []
  });
  /** 弹窗选择 */
  const [modalVisible, setModalVisible] = useState<any>(null);

  /** 选择 */
  const handleSelect = () => {
    if (selectMode === 'jump' && selectConfig?.url) {
      setData('selectPageData', selectConfig.params);
      Taro.navigateTo({
        url: selectConfig.url
      });
    }
    if (selectMode === 'modal') {
      setModalVisible(true);
    }
  };

  useDidShow(() => {
    const newValue: any = getData('selectValue');
    if (newValue) {
      onChange?.(JSON.parse(JSON.stringify(newValue)));
      resetData('selectValue');
    }
  });

  return (
    <View className={`${styles['component']} ${noStyle ? '' : 'border-outline'}`} onClick={handleSelect}>
      {!!title && (
        <Text className={`${styles['component__label']} text-subtitle`} numberOfLines={1}>
          {title}
        </Text>
      )}
      {value?.length === 0 ? (
        <View
          className={`${styles['component__placeholder']} text-placeholder ${textAlign === 'right' ? styles['component__placeholder--right'] : ''}`}
        >
          {placeholder}
        </View>
      ) : (
        <ScrollView scrollX className={styles['component__value']}>
          {value?.map((item) => {
            return (
              <View className='mr-10' key={item[fieldName.valueName]}>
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
                  {...{
                    ...componentProps,
                    payload: null
                  }}
                >
                  <Text className='text-subtitle'>{item[fieldName.keyName]} </Text>
                  <View
                    className={styles['component__icon']}
                    onClick={(e) => {
                      e.stopPropagation?.();
                      setValue((prev) => {
                        const newValue = prev.filter((v) => v[fieldName.valueName] !== item[fieldName.valueName]);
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

      {/* 全局弹框选择 */}
      {modalVisible && (
        <ModalPopupSelect
          list={[
            { dataKey: '1', dataValue: '初步意见', disabled: true },
            { dataKey: '2', dataValue: '初步意见' },
            { dataKey: '3', dataValue: '初步意见' },
            { dataKey: '4', dataValue: '初步意见' },
            { dataKey: '5', dataValue: '初步意见' },
            { dataKey: '6', dataValue: '初步意见' },
            { dataKey: '7', dataValue: '初步意见' },
            { dataKey: '8', dataValue: '初步意见' },
            { dataKey: '9', dataValue: '初步意见11' },
            { dataKey: '10', dataValue: '初步意见11' },
            { dataKey: '11', dataValue: '初步意见11' },
            { dataKey: '12', dataValue: '初步意见11' },
            { dataKey: '13', dataValue: '初步意见11' },
            { dataKey: '14', dataValue: '初步意见11' },
            { dataKey: '15', dataValue: '初步意见11' }
          ]}
          mode='multiple'
          onConfirm={(data) => {
            console.log(data, 11111111);
            setModalVisible(false);
          }}
          onCancel={() => {
            setModalVisible(false);
          }}
        />
      )}
    </View>
  );
};

export default Component;
