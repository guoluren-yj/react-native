import { Button, Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { APP_CODE } from '@/constants/application';
import type { RootState } from '@/store';
import { mergeTheme } from '@/theme';
import { iconSize } from '@/utils/const';
import { formatToMinute } from '@/utils/date-util';
import { getPermission, getTextByDict, pxTransformNumber } from '@/utils/tools';

import TouchableOpacityIcon from '@/components/TouchableOpacityIcon';
import CallPhone from '@/components/call-phone/call-phone';

import styles from './index.module.scss';

type ComponentProps = {
  row: any;
  hasBtn?: boolean;
};

const Component: React.FC<ComponentProps> = (props) => {
  const btnList = useSelector((state: RootState) => state.user.functionCodeList);
  const { row, hasBtn } = props;
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const [callPhoneVisible, setCallPhoneVisible] = useState(false);
  const addClueFollow = getPermission(btnList, `${APP_CODE}100038`);
  const addClueTask = getPermission(btnList, `${APP_CODE}100039`);
  const callPhone = getPermission(btnList, `${APP_CODE}100012`);

  return (
    <TouchableOpacityIcon
      padding={0}
      onPress={() => {
        Taro.navigateTo({ url: `/pages/clue/manage/detail/index?detailId=${row.id}` });
      }}
    >
      <View className={`${styles['component']} line-bottom`}>
        <View className='mb-10'>
          <View className='flex flex-row justify-between mb-10'>
            <Text
              className='text-title'
              style={{ maxWidth: '70%', fontWeight: 500, opacity: row.isTransformCustomer === 1 ? 0.5 : 1 }}
              numberOfLines={1}
            >
              {row.companyName ?? '-'}
            </Text>
            <View className='text-content' style={{ opacity: row.isTransformCustomer === 1 ? 0.5 : 1 }}>
              {row.status ? getTextByDict(fullDict['crm.leads.status'], `${row.status}`) : '-'}
            </View>
          </View>
          {!hasBtn && (
            <View className='flex flex-row items-center text-content mb-10'>
              最后跟进时间：{formatToMinute(row.lastFollowTime) || '-'}
            </View>
          )}
          {hasBtn && (
            <View
              className='flex flex-row items-center text-content mb-10'
              style={{ opacity: row.isTransformCustomer === 1 ? 0.5 : 1 }}
            >
              联系人姓名：{row.name ?? '-'}
            </View>
          )}
          <View
            className='flex flex-row justify-between mb-10'
            style={{ opacity: row.isTransformCustomer === 1 ? 0.5 : 1 }}
          >
            {hasBtn && <View className='flex flex-row items-center text-content'>手机号码：{row.phone ?? '-'}</View>}
            <View className='flex flex-row items-center text-content'>归属：{row.followUpName ?? '-'}</View>
          </View>
        </View>

        {hasBtn && (
          <View className='flex flex-row justify-between align-center'>
            <Button
              disabled={row.isTransformCustomer === 1}
              type='ghost'
              size='small'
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
              style={{ opacity: row.isTransformCustomer === 1 || !addClueFollow ? 0.5 : 1 }}
              onPress={(e) => {
                e?.stopPropagation();
                if (row.isTransformCustomer === 1 || !addClueFollow) {
                  return;
                }
                Taro.navigateTo({
                  url: `/pages/clue/follow/index?clientId=${row.id ?? ''}&clientName=${row.companyName ?? ''}&clientStatus=${row.status ?? ''}`
                });
              }}
            >
              <View className='flex flex-row items-center'>
                <Icon className='mr-10' name='edit' size={iconSize} />
                <Text className='text-btn'>跟进</Text>
              </View>
            </Button>

            <Button
              disabled={row.isTransformCustomer === 1}
              type='ghost'
              size='small'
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
              style={{ opacity: row.isTransformCustomer === 1 || !addClueTask ? 0.5 : 1 }}
              onPress={(e) => {
                e?.stopPropagation();
                if (row.isTransformCustomer === 1 || !addClueTask) {
                  return;
                }
                Taro.navigateTo({
                  url: `/pages/clue/task/index?clientId=${row.id ?? ''}`
                });
              }}
            >
              <View className='flex flex-row items-center'>
                <Icon className='mr-10' name='folder-add' size={iconSize} />
                <Text className='text-btn'>任务</Text>
              </View>
            </Button>

            <Button
              disabled={row.isTransformCustomer === 1}
              type='ghost'
              size='small'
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
              style={{ opacity: row.isTransformCustomer === 1 || !callPhone ? 0.5 : 1 }}
              onPress={(e) => {
                e?.stopPropagation();
                if (row.isTransformCustomer === 1 || !callPhone) {
                  return;
                }
                setCallPhoneVisible(true);
              }}
            >
              <View className='flex flex-row items-center'>
                <Icon className='mr-10' name='phone' size={iconSize} />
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
    </TouchableOpacityIcon>
  );
};

export default Component;
