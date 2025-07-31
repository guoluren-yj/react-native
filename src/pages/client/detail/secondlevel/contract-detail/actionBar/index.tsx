import { Icon, Modal } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';

import { APP_CODE } from '@/constants/application';
import type { RootState } from '@/store';
import { mergeTheme } from '@/theme/index';
import { iconSize } from '@/utils/const';
import { getPermission, getTextByDict, pxTransformNumber } from '@/utils/tools';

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
  const insets = useSafeAreaInsets();
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const btnList = useSelector((state: RootState) => state.user.functionCodeList);
  const isDownContact = getPermission(btnList, `${APP_CODE}100048`);
  const isEditContact = getPermission(btnList, `${APP_CODE}100032`);
  const isNoContact = getPermission(btnList, `${APP_CODE}100033`);

  const { detail, loadDetail, contactsId } = props;

  const [visible, setVisible] = useState(false);

  const footerButtons = [
    { text: '取消', onPress: () => setVisible(false) },
    {
      text: '确定',
      onPress: async () => {
        await terminateCustomerContract({ id: contactsId });
        setVisible(false);
        Taro.showToast({
          title: '操作成功',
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
        bottom: 0,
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
        >
          <View className='flex flex-col items-center' style={{ opacity: isDownContact ? 1 : 0.5 }}>
            <View style={{ borderRadius: pxTransformNumber(16) }}>
              <Icon name='download' color={mergeTheme.colorGray10} size={iconSize} />
            </View>
            <Text className='text-content' style={stylesSt.textDefault}>
              下载附件
            </Text>
          </View>
        </TouchableOpacityIcon>
        <TouchableOpacityIcon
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
              编辑合同
            </Text>
          </View>
        </TouchableOpacityIcon>
        <TouchableOpacityIcon
          onPress={() => {
            if (detail['1207000,contract_status'] != 1 || !isNoContact) {
              return;
            }
            setVisible(true);
          }}
        >
          <View
            className={`flex flex-col items-center ${detail['1207000,contract_status'] == 1 ? styles['page__footer-edit'] : styles['page__footer-no-edit']}`}
            style={{ opacity: isNoContact ? 1 : 0.5 }}
          >
            <View style={{ borderRadius: pxTransformNumber(16) }}>
              <Icon name='delete' color={mergeTheme.colorGray10} size={iconSize} />
            </View>
            <Text className='text-content' style={stylesSt.textDefault}>
              终止合同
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
        title='终止确认'
        transparent
        visible={visible}
        footer={footerButtons}
      >
        <Text className=' text-subtitle mt-32 text-center'>确定终止合同吗？</Text>
      </Modal>
    </View>
  );
};
