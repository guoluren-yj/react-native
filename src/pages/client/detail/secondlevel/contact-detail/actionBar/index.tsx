import { Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';

import { APP_CODE } from '@/constants/application';
import type { RootState } from '@/store';
import { mergeTheme } from '@/theme/index';
import { iconSize } from '@/utils/const';
import { getPermission, getTextByDict, pxTransformNumber } from '@/utils/tools';

import { deleteCustomerContact } from '@/services/client';

import TouchableOpacityIcon from '@/components/TouchableOpacityIcon';
import CallPhone from '@/components/call-phone/call-phone';

import styles from './index.module.scss';

const stylesSt = StyleSheet.create({
  textDefault: {
    marginTop: pxTransformNumber(8),
    fontSize: pxTransformNumber(22),
    color: mergeTheme.colorGray10
  }
});

type Props = {
  detail: any;
  loadDetail: () => void;
  clientDetail: any;
};

export default (props: Props) => {
  const { t } = useTranslation(['client', 'common']);
  const insets = useSafeAreaInsets();

  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const { detail, clientDetail } = props;
  const [callPhoneVisible, setCallPhoneVisible] = useState<boolean>(false);
  const btnList = useSelector((state: RootState) => state.user.functionCodeList);
  const isEditContact = getPermission(btnList, `${APP_CODE}100025`);
  const isDeleteContact = getPermission(btnList, `${APP_CODE}100026`);
  const isCallPhone = getPermission(btnList, `${APP_CODE}100012`);
  const addClientFollow = getPermission(btnList, `${APP_CODE}100010`);
  const clientDetailObj = clientDetail ? JSON.parse(clientDetail) : '';

  return (
    <View
      className={`${styles['page']} ps-pxTransformNumber(16)`}
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: '#fff',
        zIndex: 999,
        paddingBottom: insets.bottom < pxTransformNumber(60) ? pxTransformNumber(60) : insets.bottom
      }}
    >
      <View className='flex flex-row justify-between items-center px-32 ps-8'>
        <TouchableOpacityIcon
          onPress={() => {
            if (!isEditContact) {
              return;
            }
            Taro.navigateTo({
              url: `/pages/client/contact/add/index?contactId=${detail?.id}`
            });
          }}
        >
          <View className='flex flex-col items-center' style={{ opacity: isEditContact ? 1 : 0.5 }}>
            <View style={{ borderRadius: pxTransformNumber(16) }}>
              <Icon name='edit' color={mergeTheme.colorGray10} size={iconSize} />
            </View>
            <Text className='text-content' style={stylesSt.textDefault}>
              {t('client.clientDetail.contact.editContact')}
            </Text>
          </View>
        </TouchableOpacityIcon>
        <TouchableOpacityIcon
          onPress={() => {
            if (!addClientFollow) {
              return;
            }
            const { id, name } = detail;
            const params = {
              '1208000,contacts_id': [
                {
                  dataKey: id,
                  dataValue: name
                }
              ],
              sysIdentityConfigIds: [
                {
                  dataKey: clientDetailObj?.id,
                  dataValue: clientDetailObj?.companyName
                }
              ],

              star_rating: clientDetailObj?.starRating,
              stage: [
                {
                  dataKey: clientDetailObj?.stage,
                  dataValue: getTextByDict(fullDict['crm.customer.stage'], `${clientDetailObj?.stage || ''}`)
                }
              ]
            };
            Taro.navigateTo({
              url: `/pages/client/add-follow/index?defaultValue=${JSON.stringify(params)}&id=${id}`
            });
          }}
        >
          <View className='flex flex-col items-center' style={{ opacity: addClientFollow ? 1 : 0.5 }}>
            <View style={{ borderRadius: pxTransformNumber(16) }}>
              <Icon name='plus' color={mergeTheme.colorGray10} size={iconSize} />
            </View>
            <Text className='text-content' style={stylesSt.textDefault}>
              {t('client.clientDetail.contact.writeNewFollow')}
            </Text>
          </View>
        </TouchableOpacityIcon>

        <TouchableOpacityIcon
          onPress={() => {
            if (!isCallPhone) {
              return;
            }
            setCallPhoneVisible(true);
          }}
        >
          <View className='flex flex-col items-center' style={{ opacity: isCallPhone ? 1 : 0.5 }}>
            <View style={{ borderRadius: pxTransformNumber(16) }}>
              <Icon name='phone' color={mergeTheme.colorGray10} size={iconSize} />
            </View>
            <Text className='text-content' style={stylesSt.textDefault}>
              {t('client.clientDetail.contact.callPhone')}
            </Text>
          </View>
        </TouchableOpacityIcon>
        <TouchableOpacityIcon
          onPress={() => {
            if (!isDeleteContact) {
              return;
            }
            Taro.showModal({
              title: t('client.clientDetail.contact.confirmDeleteContact'),
              content: t('client.clientDetail.contact.deleteContactDesc'),
              success: async (res) => {
                if (res.confirm) {
                  await deleteCustomerContact({ id: detail?.id });
                  Taro.showToast({
                    title: t('common:message.actionSuccess'),
                    icon: 'none',
                    duration: 1500,
                    mask: true
                  });
                  setTimeout(() => {
                    Taro.navigateBack();
                  }, 1500);
                }
              }
            });
          }}
        >
          <View className='flex flex-col items-center' style={{ opacity: isDeleteContact ? 1 : 0.5 }}>
            <View style={{ borderRadius: pxTransformNumber(16) }}>
              <Icon name='delete' color={mergeTheme.colorGray10} size={iconSize} />
            </View>
            <Text className='text-content' style={stylesSt.textDefault}>
              {t('client.clientDetail.contact.deleteContact')}
            </Text>
          </View>
        </TouchableOpacityIcon>
      </View>
      <CallPhone
        visible={callPhoneVisible}
        baseInfo={{
          phone: detail?.phone,
          id: clientDetailObj?.id,
          bizType: '2'
        }}
        onCancel={() => setCallPhoneVisible(false)}
      />
    </View>
  );
};
