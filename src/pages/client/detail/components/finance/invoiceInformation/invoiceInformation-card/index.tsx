import baseStyles from '@/styles/base-rn';
import { Text, View } from '@tarojs/components';
import React from 'react';
import { useTranslation } from 'react-i18next';
import LinearGradientStyle from 'react-native-linear-gradient';
import { useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { formatToDate, formatToMinute } from '@/utils/date-util';
import { getTextByDict, pxTransformNumber } from '@/utils/tools';

import styles from './index.module.scss';

export default (props: { schemaValue?: any }) => {
  const { t } = useTranslation(['client', 'common']);
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const { schemaValue } = props;

  return (
    <LinearGradientStyle
      {...baseStyles.linearGradientShadowProps}
      style={{ padding: pxTransformNumber(baseStyles.linearGradientShadowProps.padding) }}
      className='rounded-12'
    >
      <View className={`${styles['page__list-item']} rounded-12`}>
        <View className='flex flex-row justify-between mt-20 mb-28'>
          <View className='flex flex-row items-center'>
            <Text className='font-bold fs-32 text-title'>
              <Text className='text-content'>{t('client.clientDetail.finance.invoiceDate')}：</Text>
              <Text className='text-content'>{formatToDate(schemaValue['invoice_date']) || '-'}</Text>
            </Text>
          </View>
          <View className='flex flex-row items-center'>
            <Text className='text-content' style={{ maxWidth: pxTransformNumber(200) }}>
              {getTextByDict(fullDict['crm.customer.invoiceType'], `${schemaValue['bill_type']}`) || '-'}
            </Text>
          </View>
        </View>
        <View className='flex flex-row justify-between mb-28'>
          <View className='flex flex-row items-center'>
            <Text className='font-bold fs-32 text-title'>
              <Text className='text-content'>{t('client.clientDetail.finance.invoiceAmount')}：</Text>
              <Text className='text-content'>{schemaValue['amount'] ?? '-'}</Text>
            </Text>
          </View>
        </View>
        <View className='flex flex-row justify-between mb-10'>
          <View className='flex flex-row items-center'>
            <Text className='font-bold fs-32 text-title'>
              <Text className='text-content'>{t('client.clientDetail.finance.handledBy')}：</Text>
              <Text className='text-content'>{schemaValue['handled_by_id_value'] || '-'}</Text>
            </Text>
          </View>
          <View className='flex flex-row items-center'>
            <Text>{formatToMinute(schemaValue['update_time'] || '-')}</Text>
          </View>
        </View>
      </View>
    </LinearGradientStyle>
  );
};
