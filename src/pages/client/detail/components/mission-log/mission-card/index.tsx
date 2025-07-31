import { Button, Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { mergeTheme } from '@/theme';
import { formatToMinute } from '@/utils/date-util';
import { getTextByDict, pxTransformNumber } from '@/utils/tools';

import SchemaView from '@/components/schema-view';

import styles from './index.module.scss';

export default (props: { fillFeild?: string[]; schemaValue?: any; onClick: () => void }) => {
  const { fillFeild, schemaValue, onClick } = props;

  const fullDict = useSelector((state: RootState) => state.dict.fullDict);

  const color: any = {
    '0': mergeTheme?.colorGray6,
    '1': mergeTheme?.colorGreen,
    '2': mergeTheme?.colorBlack,
    '3': mergeTheme?.colorGray6,
    '4': mergeTheme?.colorRed
  };

  return (
    <View
      className={`${styles['page__list-item']}`}
      onClick={() => {
        onClick?.();
      }}
    >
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
          <Text className='text-subtitle'>{!fillFeild?.includes('task_content') && schemaValue['task_content']}</Text>
        </View>
      </View>
      <View className='flex flex-row justify-between mb-10'>
        <View className='flex flex-row mb-10 flex-end flex-right'>
          <Text>{schemaValue['create_name']}</Text>
        </View>
      </View>

      {/* <SchemaView schema={schema} noBorder /> */}
    </View>
  );
};
