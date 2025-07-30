import { Button, Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { mergeTheme } from '@/theme';
import { formatToMinute } from '@/utils/date-util';
import { getTextByDict, pxTransformNumber } from '@/utils/tools';

import CallPhone from '@/components/call-phone/call-phone';

import styles from './index.module.scss';

type ComponentProps = {
  row: any;
  hasBtn?: boolean;
};

const Component: React.FC<ComponentProps> = (props) => {
  const { row, hasBtn } = props;
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const [callPhoneVisible, setCallPhoneVisible] = useState(false);

  return (
    <View className={`${styles['component']} line-bottom `}>
      <View
        onClick={() => {
          Taro.navigateTo({ url: `/pages/clue/manage/detail/index?detailId=${row.id}` });
        }}
      >
        <View className='flex flex-row justify-between mb-10'>
          <View className='text-title'>{row.companyName ?? '-'}</View>
          <View className='text-content'>
            {row.status ? getTextByDict(fullDict['crm.leads.status'], `${row.status}`) : '-'}
          </View>
        </View>
        {!hasBtn && (
          <View className='flex flex-row items-center text-content mb-10'>
            最后跟进时间：{formatToMinute(row.lastFollowTime) || '-'}
          </View>
        )}
        {hasBtn && <View className='flex flex-row items-center text-content mb-10'>联系人姓名：{row.name ?? '-'}</View>}
        <View className='flex flex-row justify-between mb-10'>
          {hasBtn && <View className='flex flex-row items-center text-content'>手机号码：{row.phone ?? '-'}</View>}
          <View className='flex flex-row items-center text-content'>归属：{row.followUpName ?? '-'}</View>
        </View>
      </View>

      {hasBtn && (
        <View className='flex flex-row justify-between items-center'>
          <Button
            disabled={row.isTransformCustomer === 1}
            type='ghost'
            styles={{
              ghostRawText: {
                color: '#333'
              },
              ghostDisabledRaw: {
                borderColor: '#fff'
              },
              ghostRaw: {
                borderColor: '#fff'
              }
            }}
          >
            <View className='flex flex-row items-center' style={{ opacity: row.isTransformCustomer === 1 ? 0.5 : 1 }}>
              <Icon className='mr-10' name='edit' />
              <Text
                className='text-btn'
                onClick={() => {
                  if (row.isTransformCustomer === 1) {
                    return;
                  }
                  Taro.navigateTo({
                    url: `/pages/clue/follow/index?clientId=${row.id ?? ''}&clientName=${row.companyName ?? ''}&clientStatus=${row.status ?? ''}`
                  });
                }}
              >
                跟进
              </Text>
            </View>
          </Button>
          <Button
            disabled={row.isTransformCustomer === 1}
            type='ghost'
            styles={{
              ghostRawText: {
                color: '#333'
              },
              ghostDisabledRaw: {
                borderColor: '#fff'
              },
              ghostRaw: {
                borderColor: '#fff'
              }
            }}
          >
            <View className='flex flex-row items-center' style={{ opacity: row.isTransformCustomer === 1 ? 0.5 : 1 }}>
              <Icon className='mr-10' name='folder-add' />
              <Text
                className='text-btn'
                onClick={() => {
                  if (row.isTransformCustomer === 1) {
                    return;
                  }
                  Taro.navigateTo({
                    url: `/pages/clue/task/index?clientId=${row.id ?? ''}`
                  });
                }}
              >
                任务
              </Text>
            </View>
          </Button>
          <Button
            disabled={row.isTransformCustomer === 1}
            type='ghost'
            styles={{
              ghostRawText: {
                color: '#333'
              },
              ghostDisabledRaw: {
                borderColor: '#fff'
              },
              ghostRaw: {
                borderColor: '#fff'
              }
            }}
          >
            <View
              className='flex flex-row items-center'
              style={{ opacity: row.isTransformCustomer === 1 ? 0.5 : 1 }}
              onClick={() => {
                if (row.isTransformCustomer === 1) {
                  return;
                }
                setCallPhoneVisible(true);
              }}
            >
              <Icon className='mr-10' name='phone' />
              <Text className='text-btn'>电话</Text>
            </View>
          </Button>
        </View>
      )}

      <CallPhone
        visible={callPhoneVisible}
        baseInfo={{
          phone: row.phone,
          id: row.id,
          bizType: '1'
        }}
        onCancel={() => setCallPhoneVisible(false)}
      />
    </View>
  );
};

export default Component;
