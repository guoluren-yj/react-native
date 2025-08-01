import { Text, View } from '@tarojs/components';
import React from 'react';
import LinearGradientStyle from 'react-native-linear-gradient';
import { useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { mergeTheme } from '@/theme';
import { linearGradientShadowProps } from '@/utils/const';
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
      {...linearGradientShadowProps}
      style={{ padding: pxTransformNumber(linearGradientShadowProps.padding) }}
      className='rounded-12'
    >
      <View className={`${styles['page__list-item']} rounded-12`}>
        <View className='flex flex-row mb-10 justify-between'>
          <View className='flex flex-row items-center'>
            <Text className='font-bold fs-32 text-title'>
              <Text className='text-content'>
                {!fillFeild?.includes('follow_time') && formatToMinute(schemaValue['follow_time'])}
              </Text>
            </Text>
          </View>
          <View className='flex flex-row items-center'>
            <Text style={{ color: color[`${schemaValue['task_status']}`] }}>
              {!fillFeild?.includes('task_status') &&
                getTextByDict(fullDict['crm.taskStatus'], `${schemaValue['task_status']}`)}
            </Text>
          </View>
        </View>
        <View className='flex flex-row justify-between mb-10'>
          <View className='flex flex-row justify-between mb-10'>
            <Text className='text-subtitle' numberOfLines={1}>
              {!fillFeild?.includes('task_content') && schemaValue['task_content']}
            </Text>
          </View>
        </View>
        <View className='flex flex-row justify-between mb-10'>
          <View className='flex flex-row mb-10 flex-end flex-right'>
            <Text>{schemaValue['create_name']}</Text>
          </View>
        </View>

        {/* <SchemaView schema={schema} noBorder /> */}
      </View>
    </LinearGradientStyle>
  );
};
