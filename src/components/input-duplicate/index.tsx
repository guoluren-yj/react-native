import { Input, Modal } from '@ant-design/react-native';
import type { InputProps } from '@ant-design/react-native';
import { ScrollView, Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

import { PKS_CLUE_CLIENT } from '@/constants/dictionaries';
import type { RootState } from '@/store';
import { mergeTheme } from '@/theme';
import { formatToMinute } from '@/utils/date-util';
import usePropsValue from '@/utils/hooks/use-props-value';
import fetchApi from '@/utils/http';
import { getSplitStr, getTextByDict, pxTransformNumber } from '@/utils/tools';

import styles from './index.module.scss';

type ValueType = string;

type ComponentProps = {
  value?: ValueType;
  defaultValue?: ValueType;
  placeholder?: string;
  reqUrl?: string;
  disabled?: boolean;
  /** 查重字段 */
  reqField?: string;
  reqParams?: string;
  uiProps?: InputProps;
  onChange?: (value: ValueType) => void;
};

const Component: React.FC<ComponentProps> = (props) => {
  const { t } = useTranslation(['components', 'common']);
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);

  const {
    placeholder = '',
    uiProps = {},
    reqUrl = '',
    reqField = '',
    reqParams = {},
    disabled = false,
    onChange
  } = props;

  const [value, setValue] = usePropsValue({
    value: props.value,
    defaultValue: props.defaultValue || ''
  });
  const [visible, setVisible] = useState<any>(null);

  /** 查重 */
  const handleCheckDuplicate = async () => {
    try {
      const res: any = await fetchApi('POST', reqUrl, {
        [reqField]: value,
        ...reqParams
      });
      if (res?.data?.records?.length) {
        setVisible(res.data.records);
      } else {
        Taro.showToast({
          title: t('inputDuplicate.notFound'),
          icon: 'none'
        });
      }
    } catch (error) {
      console.info(error);
    }
  };

  return (
    <View className={styles['component']}>
      <View className={styles['component__value']}>
        <Input
          value={value}
          disabled={disabled}
          onChange={(e: any) => {
            onChange?.(e.target.value ?? '');
          }}
          placeholder={placeholder}
          {...uiProps}
        />
      </View>
      <Text
        className={`${styles['component__btn']} text-link`}
        style={{ color: mergeTheme.brand_primary }}
        onClick={handleCheckDuplicate}
      >
        {t('inputDuplicate.checkDuplicate')}
      </Text>

      {!!visible && (
        <Modal
          title={t('inputDuplicate.checkDuplicateResult')}
          transparent
          maskClosable
          visible={visible}
          footer={[
            {
              text: t('common:button.iSee'),
              onPress: () => {
                setVisible(false);
              }
            }
          ]}
        >
          {visible && (
            <ScrollView style={{ maxHeight: pxTransformNumber(600) }}>
              {[...visible].map((item: any) => {
                return (
                  <View className='mt-10 line-bottom ps-16' key={item.companyName}>
                    <Text className='text-hint mb-10'>
                      {t('inputDuplicate.type')}: {getTextByDict(PKS_CLUE_CLIENT, `${item.type}`)}
                    </Text>
                    <View className='flex flex-row justify-between items-center mb-10'>
                      <Text className='text-btn'>{getSplitStr(item.companyName, 15) || '-'}</Text>
                      <Text className='text-hint'>
                        {item?.type == '1'
                          ? getTextByDict(fullDict['crm.leads.status'], `${item.status}`) || '-'
                          : getTextByDict(fullDict['crm.customer.stage'], `${item.stage}`) || '-'}
                      </Text>
                    </View>
                    <View className='flex flex-row justify-between items-center mb-10 flex-wrap'>
                      <Text className='text-hint'>
                        {t('inputDuplicate.lastFollow')}: {formatToMinute(item.lastFollowTime) || '-'}
                      </Text>
                    </View>
                    <View className='flex flex-row justify-between items-center mb-10 flex-wrap'>
                      <Text className='text-hint mt-10'>
                        {t('inputDuplicate.followUp')}: {item.followUpName || '-'}
                      </Text>
                    </View>
                    <View>
                      <Text style={{ width: pxTransformNumber(430) }} numberOfLines={1}>
                        {t('inputDuplicate.lastFollowContent')}: {item.lastFollowContent || '-'}
                      </Text>
                    </View>
                  </View>
                );
              })}
            </ScrollView>
          )}
        </Modal>
      )}
    </View>
  );
};

export default Component;
