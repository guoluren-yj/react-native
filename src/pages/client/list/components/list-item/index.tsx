import { Button, Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

import { APP_CODE } from '@/constants/application';
import { PKS_CLIENT_STATUS } from '@/constants/dictionaries';
import type { RootState } from '@/store';
import { mergeTheme } from '@/theme';
import { iconSize } from '@/utils/const';
import { formatToMinute } from '@/utils/date-util';
import { getPermission, getSplitStr, getTextByDict, pxTransformNumber } from '@/utils/tools';

import TouchableOpacityIcon from '@/components/TouchableOpacityIcon';
import CallPhone from '@/components/call-phone/call-phone';
import StarRating from '@/components/star-rating';

import styles from './index.module.scss';

export default (props: { search?: Boolean; row?: any }) => {
  const { t } = useTranslation(['client', 'common']);
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const btnList = useSelector((state: RootState) => state.user.functionCodeList);
  const [callPhoneVisible, setCallPhoneVisible] = useState<boolean>(false);
  const addClientFollow = getPermission(btnList, `${APP_CODE}100010`);
  const addClientTask = getPermission(btnList, `${APP_CODE}100011`);
  const callPhone = getPermission(btnList, `${APP_CODE}100012`);

  const { row } = props;

  return (
    <TouchableOpacityIcon
      padding={0}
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
            <View className='text-title' style={{ fontWeight: 500, maxWidth: pxTransformNumber(470) }}>
              {getSplitStr(row?.companyName, 15)}
            </View>
            {!props.search && (
              <View className='text-content'>
                {getTextByDict(fullDict['crm.customer.stage'], `${row?.stage || ''}`)}
              </View>
            )}
          </View>

          <View className='flex flex-row justify-between mb-10'>
            <View className='flex flex-row justify-between'>
              <Text className='text-content' style={{ maxWidth: pxTransformNumber(200) }}>
                {t('client.list.lastFollow')}：
              </Text>
              <Text className='text-content'>{formatToMinute(row?.lastFollowTime) || '-'}</Text>
            </View>
            <View className='text-content' style={{ color: row?.status == 1 ? mergeTheme.brand_primary : '' }}>
              {getTextByDict(PKS_CLIENT_STATUS, `${row?.status}`)}
            </View>
          </View>

          <View className='flex flex-row justify-between mb-10'>
            <View className='flex flex-row justify-between items-center'>
              <Text className='text-content' style={{ maxWidth: pxTransformNumber(200) }}>
                {t('client.list.starRating')}：
              </Text>
              <StarRating value={row?.starRating} />
            </View>
            <View className='flex flex-row justify-between'>
              <Text className='text-content' style={{ maxWidth: pxTransformNumber(200) }}>
                {t('client.list.principal')}：
              </Text>
              <Text className='text-content'>{row?.principalIdValue || '-'}</Text>
            </View>
          </View>

          {!props.search ? (
            <View className='flex flex-row justify-between align-center'>
              <Button
                styles={{
                  ghostDisabledRaw: {
                    borderColor: mergeTheme.colorWhite
                  },
                  ghostRaw: {
                    borderColor: mergeTheme.colorWhite
                  }
                }}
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
                        dataValue: encodeURIComponent(companyName)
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
                <View className='flex flex-row items-center'>
                  <Icon className='mr-10' name='edit' size={iconSize} />
                  <Text className='text-btn'>{t('client.list.follow')}</Text>
                </View>
              </Button>
              <Button
                styles={{
                  ghostDisabledRaw: {
                    borderColor: mergeTheme.colorWhite
                  },
                  ghostRaw: {
                    borderColor: mergeTheme.colorWhite
                  }
                }}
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
                <View className='flex flex-row items-center'>
                  <Icon className='mr-10' name='folder-add' size={iconSize} />
                  <Text className='text-btn'>{t('client.list.task')}</Text>
                </View>
              </Button>
              <Button
                styles={{
                  ghostDisabledRaw: {
                    borderColor: mergeTheme.colorWhite
                  },
                  ghostRaw: {
                    borderColor: mergeTheme.colorWhite
                  }
                }}
                type='ghost'
                style={{ opacity: callPhone ? 1 : 0.5 }}
                onPress={() => {
                  if (!callPhone) {
                    return;
                  }
                  setCallPhoneVisible(true);
                }}
              >
                <View className='flex flex-row items-center'>
                  <Icon className='mr-10' name='phone' size={iconSize} />
                  <Text className='text-btn'>{t('client.list.callPhone')}</Text>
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
