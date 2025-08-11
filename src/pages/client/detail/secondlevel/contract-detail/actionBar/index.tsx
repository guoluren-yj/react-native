import { Icon, Modal } from '@ant-design/react-native';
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
import { getPermission, pxTransformNumber } from '@/utils/tools';

import { terminateCustomerContract } from '@/services/client';

import TouchableOpacityIcon from '@/components/TouchableOpacityIcon';
import { handleDownload } from '@/components/upload/upload-button/down';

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
  loadDetail?: () => void;
  contactsId: string;
};

export default (props: Props) => {
  const { t } = useTranslation(['client', 'common']);
  const insets = useSafeAreaInsets();
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const btnList = useSelector((state: RootState) => state.user.functionCodeList);
  const isDownContact = getPermission(btnList, `${APP_CODE}100048`);
  const isEditContact = getPermission(btnList, `${APP_CODE}100032`);
  const isNoContact = getPermission(btnList, `${APP_CODE}100033`);

  const { detail, loadDetail, contactsId } = props;

  const [visible, setVisible] = useState(false);

  const footerButtons = [
    { text: t('common:button.cancel'), onPress: () => setVisible(false) },
    {
      text: t('common:button.confirm'),
      onPress: async () => {
        await terminateCustomerContract({ id: contactsId });
        setVisible(false);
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
  ];

  return (
    <View
      className={`${styles['page__footer']} ps-pxTransformNumber(16)`}
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: pxTransformNumber(80),
        backgroundColor: '#fff',
        zIndex: 999,
        paddingBottom: insets.bottom < pxTransformNumber(60) ? pxTransformNumber(60) : insets.bottom
      }}
    >
      <View className='flex flex-row justify-between items-center px-32 ps-8'>
        <TouchableOpacityIcon
          onPress={() => {
            if (!isDownContact) {
              return;
            }
            handleDownload(detail['1207000,attachments']);
          }}
          styles={{
            width: '33%'
          }}
        >
          <View className='flex flex-col items-center' style={{ opacity: isDownContact ? 1 : 0.5 }}>
            <View style={{ borderRadius: pxTransformNumber(16) }}>
              <Icon name='download' color={mergeTheme.colorGray10} size={iconSize} />
            </View>
            <Text className='text-content' style={stylesSt.textDefault}>
              {t('client.clientDetail.contract.downloadAttachment')}
            </Text>
          </View>
        </TouchableOpacityIcon>
        <TouchableOpacityIcon
          styles={{
            width: '33%'
          }}
          onPress={() => {
            if (!isEditContact) {
              return;
            }
            Taro.navigateTo({
              url: `/pages/client/contract/add/index?contactsId=${contactsId}`
            });
          }}
        >
          <View className='flex flex-col items-center' style={{ opacity: isEditContact ? 1 : 0.5 }}>
            <View style={{ borderRadius: pxTransformNumber(16) }}>
              <Icon name='edit' color={mergeTheme.colorGray10} size={iconSize} />
            </View>
            <Text className='text-content' style={stylesSt.textDefault}>
              {t('client.clientDetail.contract.editContract')}
            </Text>
          </View>
        </TouchableOpacityIcon>
        <TouchableOpacityIcon
          styles={{
            width: '33%',
            opacity: isNoContact ? 1 : 0.5
          }}
          onPress={() => {
            if (detail['1207000,contract_status'] != 1 || !isNoContact) {
              return;
            }
            setVisible(true);
          }}
        >
          <View
            className={`flex flex-col items-center ${detail['1207000,contract_status'] == 1 ? styles['page__footer-edit'] : styles['page__footer-no-edit']}`}
          >
            <View style={{ borderRadius: pxTransformNumber(16) }}>
              <Icon name='delete' color={mergeTheme.colorGray10} size={iconSize} />
            </View>
            <Text className='text-content' style={stylesSt.textDefault}>
              {t('client.clientDetail.contract.terminateContract')}
            </Text>
          </View>
        </TouchableOpacityIcon>
      </View>

      <Modal
        styles={{
          header: {
            color: '#000',
            fontWeight: 'bold'
          }
        }}
        title={t('client.clientDetail.contract.terminateConfirm')}
        transparent
        visible={visible}
        footer={footerButtons}
      >
        <Text className=' text-subtitle mt-32 text-center'>
          {t('client.clientDetail.contract.terminateConfirmContent')}
        </Text>
      </Modal>
    </View>
  );
};
