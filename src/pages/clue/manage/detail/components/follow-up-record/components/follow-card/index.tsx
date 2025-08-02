import { Button, Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import SchemaView from '@/components/schema-view';

import styles from './index.module.scss';

export default (props: { fillFeild?: string[]; schemaValue?: any }) => {
  const { t } = useTranslation(['clue', 'common']);

  const { fillFeild, schemaValue } = props;

  return (
    <View className='flex flex-col'>
      <View className={`${styles['page__list-item']}`}>
        <View className='flex flex-row justify-between mb-10'>
          <View className='flex flex-row items-center mr-24'>
            <Text className='font-bold fs-32 text-title'>{schemaValue['follow_name']}</Text>
            <View className='ml-10'>{!fillFeild?.includes('follow_type') && schemaValue['follow_type']}</View>
          </View>
          <View className='flex flex-row items-center '>
            <Text>{t('follow.list.contacts')}：</Text>
            <Text>{!fillFeild?.includes('contacts_id') && schemaValue['contacts_id']}</Text>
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
            <Text>{!fillFeild?.includes('follow_time') && schemaValue['follow_time']}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};
