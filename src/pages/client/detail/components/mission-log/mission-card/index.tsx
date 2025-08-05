import baseStyles from '@/styles/base-rn';
import { Text, View } from '@tarojs/components';
import React from 'react';
import LinearGradientStyle from 'react-native-linear-gradient';
import { useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { mergeTheme } from '@/theme';
import { formatToMinute } from '@/utils/date-util';
import { getTextByDict, pxTransformNumber } from '@/utils/tools';

import styles from './index.module.scss';

export default (props: { fillFeild?: string[]; schemaValue?: any }) => {
  const { fillFeild, schemaValue } = props;

  const fullDict = useSelector((state: RootState) => state.dict.fullDict);

  const color: any = {
    '0': mergeTheme?.colorGray6,
    '1': mergeTheme?.colorGreen,
    '2': mergeTheme?.colorBlack,
    '3': mergeTheme?.colorGray6,
    '4': mergeTheme?.colorRed
  };

  return (
    <LinearGradientStyle
      {...baseStyles.linearGradientShadowProps}
      style={{ padding: pxTransformNumber(baseStyles.linearGradientShadowProps.padding) }}
      className='rounded-12'
    >
      <View className={`${styles['page__list-item']} rounded-12`}>
        <View className='flex flex-row justify-between mb-10'>
          <Text className='text-content'>
            {!fillFeild?.includes('follow_time') && formatToMinute(schemaValue['follow_time'])}
          </Text>

          <Text style={{ color: color[`${schemaValue['task_status']}`] }} className='text-hint'>
            {!fillFeild?.includes('task_status') &&
              getTextByDict(fullDict['crm.taskStatus'], `${schemaValue['task_status']}`)}
          </Text>
        </View>

        <View className='flex flex-row justify-between mb-10 items-start'>
          <Text className='text-subtitle' style={{ maxWidth: pxTransformNumber(500) }} numberOfLines={2}>
            {!fillFeild?.includes('task_content') && schemaValue['task_content']}
          </Text>
          <View className='flex justify-end items-end'>
            <Text>{schemaValue['create_name']}</Text>
          </View>
        </View>
      </View>
    </LinearGradientStyle>
  );
};
