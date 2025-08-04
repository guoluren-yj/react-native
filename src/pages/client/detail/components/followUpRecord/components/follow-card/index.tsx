import baseStyles from '@/styles/base-rn';
import { Image, Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import React from 'react';
import { useTranslation } from 'react-i18next';
import LinearGradientStyle from 'react-native-linear-gradient';
import { useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { formatToMinute } from '@/utils/date-util';
import { getTextByDict, pxTransformNumber } from '@/utils/tools';

import PlayerButton from '@/components/player/player-button';

import styles from './index.module.scss';

export default (props: { fillFeild?: string[]; schemaValue?: any }) => {
  const { t } = useTranslation(['client', 'common']);
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const { fillFeild, schemaValue } = props;

  return (
    <LinearGradientStyle
      {...baseStyles.linearGradientShadowProps}
      style={{ padding: pxTransformNumber(baseStyles.linearGradientShadowProps.padding) }}
      className='rounded-12'
    >
      <View className='flex flex-col'>
        <View className={`${styles['page__list-item']} rounded-12`}>
          <View className='flex flex-row justify-between mb-10'>
            <View className='flex flex-row items-center mr-24'>
              <Text className='font-bold fs-32 text-title'>{schemaValue['follow_name']}</Text>
              <View className='ml-10'>
                {!fillFeild?.includes('follow_type') &&
                  getTextByDict(fullDict['crm.followType'], `${schemaValue['follow_type']}`)}
              </View>
              {schemaValue['duration'] && (
                <PlayerButton time={schemaValue['duration']} url={schemaValue['recordUrl']} />
              )}
            </View>
            <View className='flex flex-row items-center '>
              <Text>{t('client.clientDetail.contactTitle')}：</Text>
              <Text style={{ maxWidth: pxTransformNumber(240) }} numberOfLines={1}>
                {!fillFeild?.includes('contactsName') && schemaValue['contactsName']}
              </Text>
            </View>
          </View>
          <View className='flex'>
            <View className='flex flex-row justify-between'>
              <Text className='text-subtitle'>
                {!fillFeild?.includes('follow_content') && schemaValue['follow_content']}
              </Text>
            </View>
          </View>
          <View className='flex mb-10'>
            <View className='flex flex-row flex-wrap'>
              {schemaValue['attachments']?.map((item: any) => {
                return (
                  <Image
                    key={item.fileUrl}
                    src={item.fileUrl}
                    style={{ width: pxTransformNumber(144), height: pxTransformNumber(144) }}
                    className='mr-10 mt-10 rounded-12'
                    onClick={() => {
                      Taro.previewImage({
                        current: item.fileUrl,
                        urls: schemaValue['attachments']?.map((val: any) => val.fileUrl) || []
                      });
                    }}
                  />
                );
              })}
            </View>
          </View>
          <View className='flex flex-row justify-between'>
            <View className='flex flex-row justify-between'>
              <Text>
                {!fillFeild?.includes('follow_time') &&
                  (schemaValue['follow_time'] ? formatToMinute(schemaValue['follow_time']) : '')}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </LinearGradientStyle>
  );
};
