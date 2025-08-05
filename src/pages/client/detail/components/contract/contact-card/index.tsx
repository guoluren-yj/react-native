import baseStyles from '@/styles/base-rn';
import { Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import React from 'react';
import { useTranslation } from 'react-i18next';
import LinearGradientStyle from 'react-native-linear-gradient';
import { useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { mergeTheme } from '@/theme';
import { iconSize } from '@/utils/const';
import { formatToDate } from '@/utils/date-util';
import { getSplitStr, getTextByDict, pxTransformNumber } from '@/utils/tools';

import styles from './index.module.scss';

export default (props: { fillFeild?: string[]; schemaValue?: any }) => {
  const { t } = useTranslation(['client', 'common']);
  const { schemaValue } = props;
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);

  const mapColor: any = {
    0: '',
    1: 'text-green',
    2: 'text-red'
  };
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
              <Text className='text-content'>{t('client.clientDetail.contract.signing')}：</Text>
              <Text className='text-content'>{getSplitStr(schemaValue['contracting_party_id_value'], 8) || '-'}</Text>
            </Text>
          </View>
          <View className='flex flex-row items-center'>
            <Text
              className={`${mapColor[schemaValue['contract_status']]}`}
              style={{ maxWidth: pxTransformNumber(200) }}
            >
              {getTextByDict(fullDict['crm.contract.status'], `${schemaValue['contract_status']}`) || '-'}
            </Text>
          </View>
        </View>
        {/* <View className='flex flex-row justify-between mb-28'>
          <View className='flex flex-row items-center'>
            <Text className='font-bold fs-32 text-title'>
              <Text className='text-content'>签约主体：</Text>
              <Text className='text-content'>{schemaValue['contracting_party_id_value'] || '-'}</Text>
            </Text>
          </View>
        </View> */}
        <View className='flex flex-row justify-between mb-28'>
          <View className='flex flex-row items-center'>
            <Text className='font-bold fs-32 text-title'>
              <Text className='text-content'>{t('client.clientDetail.contract.signDate')}：</Text>
              <Text className='text-content'>{formatToDate(schemaValue['sign_date']) || '-'}</Text>
            </Text>
          </View>
        </View>
        <View className='flex flex-row justify-between mb-10 align-center'>
          <View className='flex flex-row items-center'>
            <Text className='text-content'>{t('client.clientDetail.contract.contractDate')}：</Text>
            <Text className='text-content'>
              {formatToDate(schemaValue['start_date']) || '-'} - {formatToDate(schemaValue['end_date']) || '-'}
            </Text>
          </View>
          <Icon name='right' color={mergeTheme.colorGray10} size={iconSize} style={{ opacity: 0.5 }} />
        </View>
      </View>
    </LinearGradientStyle>
  );
};
