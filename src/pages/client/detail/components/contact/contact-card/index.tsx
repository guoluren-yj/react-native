import baseStyles from '@/styles/base-rn';
import { Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import LinearGradientStyle from 'react-native-linear-gradient';
import { useSelector } from 'react-redux';

import { APP_CODE } from '@/constants/application';
import type { RootState } from '@/store';
import { mergeTheme } from '@/theme';
import { iconSize } from '@/utils/const';
import { getPermission, getTextByDict, pxTransformNumber } from '@/utils/tools';

import TouchableOpacityIcon from '@/components/TouchableOpacityIcon';
import CallPhone from '@/components/call-phone/call-phone';

import styles from './index.module.scss';

export default (props: { fillFeild?: string[]; schemaValue?: any; moduleCode: number; detail?: any }) => {
  const { t } = useTranslation(['client', 'common']);
  const { fillFeild, schemaValue, moduleCode, detail } = props;
  const btnList = useSelector((state: RootState) => state.user.functionCodeList);

  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const [callPhoneVisible, setCallPhoneVisible] = useState<boolean>(false);
  const isCallPhone = getPermission(btnList, `${APP_CODE}100012`);

  return (
    <TouchableOpacityIcon
      onPress={() => {
        Taro.navigateTo({
          url: `/pages/client/detail/secondlevel/contact-detail/index?moduleCode=${moduleCode}&id=${schemaValue?.id}&clientDetail=${detail ? JSON.stringify(detail) : ''}`
        });
      }}
    >
      <LinearGradientStyle
        {...baseStyles.linearGradientShadowProps}
        style={{ padding: pxTransformNumber(baseStyles.linearGradientShadowProps.padding) }}
        className='rounded-12'
      >
        <View className={`${styles['page__list-item']} rounded-12`}>
          <View className='flex flex-row justify-between mb-20'>
            <View className='flex flex-row items-center'>
              <Text className='font-bold fs-32 text-title'>{schemaValue?.name}</Text>
              {schemaValue.is_primary == 1 && (
                <View className={`ml-10 border-outline ${styles['page__tag']} text-green`}>
                  {t('client.clientDetail.contact.title')}
                </View>
              )}
            </View>

            <TouchableOpacityIcon
              onPress={() => {
                if (!isCallPhone) {
                  return;
                }
                setCallPhoneVisible(true);
              }}
            >
              <View className='flex flex-row items-center' style={{ opacity: isCallPhone ? 1 : 0.5 }}>
                <View className='flex flex-row items-center'>
                  <Icon name='phone' color={mergeTheme.color_icon_base} size={iconSize} />
                  <View className='ml-10'></View>
                </View>
              </View>
            </TouchableOpacityIcon>
          </View>
          <View className='flex flex-row justify-between'>
            <View className='flex flex-row justify-between mb-10'>
              <Text className='text-tip'>{t('client.clientDetail.contact.mobilePhone')}：</Text>
              <Text className='text-tip'>{schemaValue?.phone}</Text>
            </View>
            <View className='flex flex-row justify-between mb-10 items-center'>
              <Text className='text-tip'>{t('client.clientDetail.contact.role')}：</Text>
              <Text className='text-tip'>
                {(!fillFeild?.includes('role_type') &&
                  getTextByDict(fullDict['crm.roleType'], `${schemaValue['role_type']}`)) ||
                  '-'}
              </Text>
              <Icon name='right' color={mergeTheme.colorGray8} size={iconSize} style={{ opacity: 0.5 }} />
            </View>
          </View>

          <CallPhone
            visible={callPhoneVisible}
            baseInfo={{
              phone: schemaValue.phone,
              id: detail.id,
              bizType: '2'
            }}
            onCancel={() => setCallPhoneVisible(false)}
          />
        </View>
      </LinearGradientStyle>
    </TouchableOpacityIcon>
  );
};
