import { Button, Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { APP_CODE } from '@/constants/application';
import { PKS_CLIENT_STATUS } from '@/constants/dictionaries';
import type { RootState } from '@/store';
import { formatToMinute } from '@/utils/date-util';
import { getPermission, getSplitStr, getTextByDict } from '@/utils/tools';

import TouchableOpacityIcon from '@/components/TouchableOpacityIcon';
import CallPhone from '@/components/call-phone/call-phone';
import StarRating from '@/components/star-rating';

import styles from './index.module.scss';

export default (props: { search?: Boolean; row?: any }) => {
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const [callPhoneVisible, setCallPhoneVisible] = useState<boolean>(false);
  const btnList = useSelector((state: RootState) => state.user.functionCodeList);
  const addClientFollow = getPermission(btnList, `${APP_CODE}100010`);
  const addClientTask = getPermission(btnList, `${APP_CODE}100011`);
  const callPhone = getPermission(btnList, `${APP_CODE}100012`);

  const { row } = props;

  return (
    <TouchableOpacityIcon
      onPress={() => {
        Taro.navigateTo({
          url: `/pages/client/detail/index?detailId=${row?.id}`
        });
      }}
    >
      <View className='flex flex-col'>
        <View
          className={`${styles['page__list-item']}`}
          style={{
            borderBottomWidth: 1,
            borderColor: '#e8e8e8'
          }}
        >
          <View className='flex flex-row justify-between mb-10'>
            <View className='text-title'>{getSplitStr(row?.companyName, 15)}</View>
            {!props.search && (
              <View>
                <Text>{getTextByDict(fullDict['crm.customer.stage'], `${row?.stage || ''}`)}</Text>
              </View>
            )}
          </View>
          <View className='flex flex-row justify-between mb-10'>
            <View className='flex flex-row justify-between'>
              <Text>最后跟进：</Text>
              <Text>{formatToMinute(row?.lastFollowTime) || '-'}</Text>
            </View>
            <View>
              <Text>{getTextByDict(PKS_CLIENT_STATUS, `${row?.status}`)}</Text>
            </View>
          </View>
          <View className='flex flex-row justify-between mb-10'>
            <View className='flex flex-row justify-between mb-10'>
              <Text>客户星级：</Text>
              <StarRating value={row?.starRating} />
            </View>
            <View className='flex flex-row justify-between mb-10'>
              <Text>归属：</Text>
              <Text>{row?.principalIdValue || '-'}</Text>
            </View>
          </View>

          {!props.search ? (
            <View className='flex flex-row justify-between align-center'>
              <Button
                styles={{
                  ghostRawText: {
                    color: '#333'
                  },
                  ghostRaw: {
                    borderColor: '#fff'
                  }
                }}
                size='small'
                type='ghost'
                style={{ opacity: addClientFollow ? 1 : 0.5 }}
                onPress={() => {
                  if (!addClientFollow) {
                    return;
                  }
                  const { id, companyName } = row;
                  const params = {
                    sysIdentityConfigIds: [
                      {
                        dataKey: id,
                        dataValue: companyName
                      }
                    ],
                    star_rating: row?.starRating,
                    stage: row?.stage
                      ? [
                          {
                            dataKey: row?.stage,
                            dataValue: getTextByDict(fullDict['crm.customer.stage'], `${row?.stage || ''}`)
                          }
                        ]
                      : null
                  };
                  Taro.navigateTo({
                    url: `/pages/client/add-follow/index?defaultValue=${JSON.stringify(params)}&id=${id}`
                  });
                }}
              >
                <View className='flex flex-row'>
                  <Icon name='edit' size={18} />
                  <Text className='ml-10'>跟进</Text>
                </View>
              </Button>
              <Button
                styles={{
                  ghostRawText: {
                    color: '#333'
                  },
                  ghostRaw: {
                    borderColor: '#fff'
                  }
                }}
                size='small'
                type='ghost'
                style={{ opacity: addClientTask ? 1 : 0.5 }}
                onPress={() => {
                  if (!addClientTask) {
                    return;
                  }
                  const { id } = row;
                  Taro.navigateTo({ url: `/pages/client/add-task/index?id=${id}` });
                }}
              >
                <View className='flex flex-row'>
                  <Icon name='folder-add' size={18} />
                  <Text className='ml-10'>任务</Text>
                </View>
              </Button>
              <Button
                styles={{
                  ghostRawText: {
                    color: '#333'
                  },
                  ghostRaw: {
                    borderColor: '#fff'
                  }
                }}
                size='small'
                type='ghost'
                style={{ opacity: callPhone ? 1 : 0.5 }}
                onPress={() => {
                  if (!callPhone) {
                    return;
                  }
                  setCallPhoneVisible(true);
                }}
              >
                <View className='flex flex-row'>
                  <Icon name='phone' size={18} />
                  <Text className='ml-10'>电话</Text>
                </View>
              </Button>
            </View>
          ) : null}
        </View>

        <CallPhone
          visible={callPhoneVisible}
          baseInfo={{
            phone: row.phone,
            id: row.id,
            bizType: '2'
          }}
          onCancel={() => setCallPhoneVisible(false)}
        />
      </View>
    </TouchableOpacityIcon>
  );
};
