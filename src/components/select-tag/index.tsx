import { Icon, Tag } from '@ant-design/react-native';
import type { TagProps } from '@ant-design/react-native';
import { ScrollView, Text, View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { mergeTheme } from '@/theme';
import usePropsValue from '@/utils/hooks/use-props-value';
import { pxTransformNumber } from '@/utils/tools';
import { getData, resetData, setData } from '@/utils/transform';

import AreaPicker from '@/components/area-picker';
import ModalPopupOrganizationTreeSelect from '@/components/modal-popup-organization-tree-select';
import ModalPopupSelect from '@/components/modal-popup-select';

import styles from './index.module.scss';

type ValueType = Recordable[];

type ComponentProps = {
  name?: string | number;
  value?: ValueType;
  defaultValue?: ValueType;
  title?: string;
  placeholder?: string;
  textAlign?: 'left' | 'right';
  noStyle?: boolean;
  isMultiple?: boolean;
  metaValue?: string;
  fieldName?: { keyName: string; valueName: string };
  selectMode?: 'modal' | 'treeModal' | 'jump' | 'areaPicker';
  selectConfig?: Recordable & { pageUrl: string; url: string };
  payload?: Recordable;
  uiProps?: TagProps;
  disabled?: boolean;
  onChange?: (value: ValueType) => void;
  form?: any;
};

const Component: React.FC<ComponentProps> = (props) => {
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);

  const {
    name,
    title = '',
    placeholder = '请选择',
    fieldName = { keyName: 'dataValue', valueName: 'dataKey' },
    noStyle = false,
    metaValue = '',
    textAlign = 'left',
    isMultiple = false,
    uiProps = {},
    selectMode = 'modal',
    selectConfig,
    form,
    disabled = false,
    onChange
  } = props;

  const [value, setValue] = usePropsValue({
    value: props.value,
    defaultValue: props.defaultValue || []
  });
  /** 选择弹窗 */
  const [modalVisible, setModalVisible] = useState<any>(null);
  /**  树选择弹窗 */
  const [treeModalVisible, setTreeModalVisible] = useState<any>(null);
  /**  地区弹框 */
  const [treeAreaPickerModalVisible, setTreeAreaPickerModalVisible] = useState<any>(null);

  /** 滚动距离左侧 */
  const [scrollLeft, setScrollLeft] = useState(0);

  useEffect(() => {
    setTimeout(() => {
      setScrollLeft(9999);
    }, 200);
  }, [value]);

  /** 选择 */
  const handleSelect = () => {
    if (disabled) {
      return;
    }
    if (selectMode === 'jump' && selectConfig?.pageUrl) {
      // 如果是客户联系人接口 需要拼接客户id
      if (selectConfig?.url?.includes('/tenantContacts/queryCustomerContacts')) {
        selectConfig.params = {
          ...(selectConfig.params || {}),
          id: form?.getFieldValue('sysIdentityConfigIds')?.[0]?.dataKey
        };
        selectConfig.customHost = 'Local';
        selectConfig.customService = 'Crm';
      }
      setData('selectPageData', {
        defaultValue: value || form?.getFieldValue(name),
        mode: isMultiple ? 'multiple' : 'single',
        ...selectConfig
      });
      Taro.navigateTo({
        url: selectConfig.pageUrl
      });
    }
    if (selectMode === 'modal') {
      setModalVisible(true);
    }
    if (selectMode === 'treeModal') {
      setTreeModalVisible(true);
    }
    if (selectMode === 'areaPicker') {
      setTreeAreaPickerModalVisible(true);
    }
  };

  // 根据选择的字段处理逻辑
  const setFeildFn = (data: any) => {
    if (data.selectPageData?.name === selectConfig?.neededFeildName) {
      form && form?.setFieldValue?.(selectConfig?.resetFeildName, '');
    }
  };

  useDidShow(() => {
    const newValue: any = getData('selectValue');
    if (newValue) {
      const copy = JSON.parse(JSON.stringify(newValue));
      if (copy.selectPageData.name === name) {
        onChange?.([...copy.selectList]);
        resetData('selectValue');
      }
      setFeildFn(newValue);
    }
  });

  // 解析地区格式
  const parseArea = (arr: any) => {
    return `${arr?.children[0]?.label}-${arr?.children[0]?.children[0]?.label}`;
  };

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
        <ScrollView className={styles['component__value']} scrollLeft={scrollLeft} scrollX scrollWithAnimation>
          <View className={`${textAlign === 'right' ? styles['component__value-wrapper--right'] : ''}`}>
            {Array.isArray(value) &&
              value?.map((item) => {
                return (
                  <View
                    className={`${textAlign ? styles['component__value--right'] : ''} mr-10`}
                    key={item[fieldName.valueName]}
                  >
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
                          paddingRight: pxTransformNumber(10)
                        }
                      }}
                      {...uiProps}
                    >
                      <Text className='text-subtitle'>
                        {selectMode !== 'areaPicker' ? item[fieldName.keyName] : parseArea(item)}{' '}
                      </Text>
                      {!disabled && !uiProps.disabled && (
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
                      )}
                    </Tag>
                  </View>
                );
              })}
          </View>
        </ScrollView>
      )}

      {/* 单列选择弹框 */}
      {modalVisible && (
        <ModalPopupSelect
          defaultSelectData={Array.isArray(value) ? value.map((item) => item.dataKey) : []}
          list={fullDict[metaValue]}
          mode={isMultiple ? 'multiple' : 'single'}
          onConfirm={(data) => {
            onChange?.([...data]);
            setModalVisible(false);
          }}
          onCancel={() => {
            setModalVisible(false);
          }}
        />
      )}

      {/* 树选择弹框 */}
      {treeModalVisible && (
        <ModalPopupOrganizationTreeSelect
          defaultSelectData={Array.isArray(value) ? value.map((item) => item.dataKey) : []}
          mode={isMultiple ? 'multiple' : 'single'}
          onConfirm={(data) => {
            onChange?.([...data]);
            setTreeModalVisible(false);
          }}
          onCancel={() => {
            setTreeModalVisible(false);
          }}
        />
      )}

      {/* 地区 */}
      {treeAreaPickerModalVisible && (
        <AreaPicker
          onChange={(val) => {
            onChange?.([...val]);
            setTreeAreaPickerModalVisible(false);
          }}
          onCancel={() => {
            setTreeAreaPickerModalVisible(false);
          }}
        />
      )}
    </View>
  );
};

export default Component;
