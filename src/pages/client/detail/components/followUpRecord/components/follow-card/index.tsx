import { Text, View } from '@tarojs/components';
import React from 'react';
import { useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { formatToMinute } from '@/utils/date-util';
import { getTextByDict } from '@/utils/tools';

import PlayerButton from '@/components/player/player-button';

import styles from './index.module.scss';

export default (props: { fillFeild?: string[]; schemaValue?: any }) => {
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const { fillFeild, schemaValue } = props;

  return (
    <View className='flex flex-col'>
      <View className={`${styles['page__list-item']} rounded-12`}>
        <View className='flex flex-row justify-between mb-10'>
          <View className='flex flex-row items-center mr-24'>
            <Text className='font-bold fs-32 text-title'>{schemaValue['follow_name']}</Text>
            <View className='ml-10'>
              {!fillFeild?.includes('follow_type') &&
                getTextByDict(fullDict['crm.followType'], `${schemaValue['follow_type']}`)}
            </View>
            {schemaValue['duration'] && <PlayerButton time={schemaValue['duration']} url={schemaValue['recordUrl']} />}
          </View>
          <View className='flex flex-row items-center '>
            <Text>联系人：</Text>
            <Text>{!fillFeild?.includes('contactsName') && schemaValue['contactsName']}</Text>
          </View>
        </View>
        <View className='flex mb-10'>
          <View className='flex flex-row justify-between mb-10'>
            <Text className='text-subtitle'>
              {!fillFeild?.includes('follow_content') && schemaValue['follow_content']}
            </Text>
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
  );
};
