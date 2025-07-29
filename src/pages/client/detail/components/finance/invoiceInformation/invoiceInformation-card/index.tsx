import { Button, Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { mergeTheme } from '@/theme';
import { formatToDate, formatToMinute } from '@/utils/date-util';
import { getTextByDict, pxTransformNumber } from '@/utils/tools';

import styles from './index.module.scss';

export default (props: { schemaValue?: any; onClick: () => void }) => {
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const { schemaValue, onClick } = props;

  return (
    <View
      className={`${styles['page__list-item']}`}
      onClick={() => {
        onClick?.();
      }}
    >
      <View className='flex flex-row justify-between mt-20 mb-28'>
        <View className='flex flex-row items-center'>
          <Text className='font-bold fs-32 text-title'>
            <Text className='text-content'>开票日期：</Text>
            <Text className='text-content'>{formatToDate(schemaValue['invoice_date']) || '-'}</Text>
          </Text>
        </View>
        <View className='flex flex-row items-center'>
          <Text className='text-content'>
            {getTextByDict(fullDict['crm.customer.invoiceType'], `${schemaValue['bill_type']}`) || '-'}
          </Text>
        </View>
      </View>
      <View className='flex flex-row justify-between mb-28'>
        <View className='flex flex-row items-center'>
          <Text className='font-bold fs-32 text-title'>
            <Text className='text-content'>开票金额：</Text>
            <Text className='text-content'>{schemaValue['amount'] || '-'}</Text>
          </Text>
        </View>
      </View>
      <View className='flex flex-row justify-between mb-10'>
        <View className='flex flex-row items-center'>
          <Text className='font-bold fs-32 text-title'>
            <Text className='text-content'>发票经手人：</Text>
            <Text className='text-content'>{schemaValue['handled_by_id_value'] || '-'}</Text>
          </Text>
        </View>
        <View className='flex flex-row items-center'>
          <Text>{formatToMinute(schemaValue['update_time'] || '-')}</Text>
        </View>
      </View>
    </View>
  );
};
