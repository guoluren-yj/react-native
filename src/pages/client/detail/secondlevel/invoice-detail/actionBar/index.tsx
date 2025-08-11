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
import { getPermission, goPreview, pxTransformNumber } from '@/utils/tools';

import { delTenantCustomerInvoice } from '@/services/client';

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
  invoiceId: string;
  loadDetail?: () => void;
  tenantCustomerId: string;
};

export default (props: Props) => {
  const { t } = useTranslation(['client', 'common']);
  const insets = useSafeAreaInsets();
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const { detail, loadDetail, invoiceId, tenantCustomerId } = props;
  const [visible, setVisible] = useState(false);
  const btnList = useSelector((state: RootState) => state.user.functionCodeList);
  const isLookInvoice = getPermission(btnList, `${APP_CODE}100030`);
  const isDownInvoice = getPermission(btnList, `${APP_CODE}100031`);
  const isEditInvoice = getPermission(btnList, `${APP_CODE}100028`);
  const isDeleteInvoice = getPermission(btnList, `${APP_CODE}100029`);

  const footerButtons = [
    { text: t('common:button.cancel'), onPress: () => setVisible(false) },
    {
      text: t('common:button.confirm'),
      onPress: async () => {
        await delTenantCustomerInvoice({ id: invoiceId });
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
            // if (!detail['1206000,attachment_list'] || !isLookInvoice) {
            //   return;
            // }
            if (!isLookInvoice) {
              return;
            }
            goPreview(detail['1206000,attachment_list'][0]);
          }}
        >
          <View className='flex flex-col items-center' style={{ opacity: isLookInvoice ? 1 : 0.5 }}>
            <View style={{ borderRadius: pxTransformNumber(16) }}>
              <Icon name='file-search' color={mergeTheme.colorGray10} size={iconSize} />
            </View>
            <Text className='text-content' style={stylesSt.textDefault}>
              {t('client.clientDetail.invoice.viewInvoice')}
            </Text>
          </View>
        </TouchableOpacityIcon>
        <TouchableOpacityIcon
          onPress={() => {
            if (!isDownInvoice) {
              return;
            }
            handleDownload(detail['1206000,attachment_list']);
          }}
        >
          <View className='flex flex-col items-center' style={{ opacity: isDownInvoice ? 1 : 0.5 }}>
            <View style={{ borderRadius: pxTransformNumber(16) }}>
              <Icon name='download' color={mergeTheme.colorGray10} size={iconSize} />
            </View>
            <Text className='text-content' style={stylesSt.textDefault}>
              {t('client.clientDetail.invoice.downloadInvoice')}
            </Text>
          </View>
        </TouchableOpacityIcon>
        <TouchableOpacityIcon
          onPress={() => {
            if (!isEditInvoice) {
              return;
            }
            Taro.navigateTo({
              url: `/pages/client/invoice/add/index?invoiceId=${invoiceId}&tenantCustomerId=${tenantCustomerId}`
            });
          }}
        >
          <View className='flex flex-col items-center' style={{ opacity: isEditInvoice ? 1 : 0.5 }}>
            <View style={{ borderRadius: pxTransformNumber(16) }}>
              <Icon name='edit' color={mergeTheme.colorGray10} size={iconSize} />
            </View>
            <Text className='text-content' style={stylesSt.textDefault}>
              {t('client.clientDetail.invoice.editInvoice')}
            </Text>
          </View>
        </TouchableOpacityIcon>

        <TouchableOpacityIcon
          onPress={() => {
            if (!isDeleteInvoice) {
              return;
            }
            setVisible(true);
          }}
        >
          <View className='flex flex-col items-center' style={{ opacity: isDeleteInvoice ? 1 : 0.5 }}>
            <View style={{ borderRadius: pxTransformNumber(16) }}>
              <Icon name='delete' color={mergeTheme.colorGray10} size={iconSize} />
            </View>
            <Text className='text-content' style={stylesSt.textDefault}>
              {t('client.clientDetail.invoice.deleteInvoice')}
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
        title={t('client.clientDetail.invoice.deleteInvoice')}
        transparent
        visible={visible}
        footer={footerButtons}
      >
        <Text className=' text-subtitle mt-32 text-center'>
          {t('client.clientDetail.invoice.confirmDeleteInvoice')}
        </Text>
      </Modal>
    </View>
  );
};
