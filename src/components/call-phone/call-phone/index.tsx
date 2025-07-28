import { Text, View } from '@tarojs/components';
import { useEffect, useRef, useState } from 'react';
import { Alert, Linking, Platform } from 'react-native';
import { PERMISSIONS, RESULTS, check, request } from 'react-native-permissions';

import AlertModal from '@/components/alert';
import ModalPopup from '@/components/modal-popup-select';

import ConsumeCount from '../consume-count';
import PrivacyPhone from '../privacy-phone';
import SelectCity from '../select-city';

import styles from './index.module.scss';

{
  /* <CallPhone visible={callPhoneVisible} phone={row.phone} onCancel={() => setCallPhoneVisible(false)} /> */
}
type TProps = {
  phone: string; // 客户手机号
  visible: boolean;
  onCancel: () => void;
};
export default (props: TProps) => {
  const { phone, onCancel, visible } = props;
  const [isPermission, setPermission] = useState<boolean>(false); // 是否显示获取权限弹窗
  const [privacyVisible, setPrivacyVisible] = useState<boolean>(false); // 是否显示获取权限弹窗
  const currentPhone = useRef<string>(phone);
  const [isShowPivacyPhone, setShowPivacyPhone] = useState<boolean>(false); // 是否30天内
  const [isShowCity, setShowCity] = useState<boolean>(false); // 选择城市
  const [type, setType] = useState<number>(0); // 0 生成虚拟号 1拨打虚拟号
  const checkPermiss = async () => {
    if (Platform.OS === 'ios') {
      return;
    }
    const res1 = await check(PERMISSIONS.ANDROID.CALL_PHONE);
    if (res1 === RESULTS.DENIED) {
      console.log('没有权限');
      setPermission(true);
    } else {
      requestCallPhonePermissions();
    }
  };

  const requestCallPhonePermissions = async () => {
    if (Platform.OS === 'ios') {
      return;
    } else {
      // 请求电话权限
      const grantedCamera = await request(PERMISSIONS.ANDROID.CALL_PHONE);
      if (grantedCamera === RESULTS.GRANTED) {
        Linking.openURL(`tel:${currentPhone.current}`);
      } else {
        Alert.alert('需要通话权限才能拨打电话', '请前往设置开启通话权限', [
          { text: '取消', style: 'cancel' },
          { text: '去设置', onPress: () => Linking.openSettings() }
        ]);
      }
    }
  };

  const call = async () => {
    if (Platform.OS === 'android') {
      checkPermiss();
      return;
    }
    Linking.openURL(`tel:${currentPhone.current}`);
  };

  const showActionSheet = (index: number) => {
    switch (Number(index)) {
      case 0: // 隐私号外呼
        {
          setPrivacyVisible(true);
        }
        break;
      case 1: // 直接外呼
        {
          call();
        }
        break;

      default:
        break;
    }
  };
  return (
    <>
      {visible && (
        <ModalPopup
          headerText='拨打电话'
          list={[
            { dataKey: '0', dataValue: '隐私号外呼' },
            { dataKey: '1', dataValue: '直接外呼' }
          ]}
          onConfirm={(res: any) => {
            showActionSheet(res[0].dataKey);
          }}
          onCancel={onCancel}
        />
      )}
      {isPermission && (
        <AlertModal
          content='需要通话权限才能拨打电话,允许吗?'
          onCancel={() => {
            setPermission(false);
          }}
          onConfirm={() => {
            setPermission(!isPermission);
            requestCallPhonePermissions();
          }}
        />
      )}
      {privacyVisible && (
        <PrivacyPhone
          type={type}
          phone={phone}
          loadPrivacyPhone={() => {
            setPrivacyVisible(false);
            setShowPivacyPhone(true);
          }}
          calllAction={(newPhone: string) => {
            currentPhone.current = newPhone;
            call();
          }}
          onCancel={() => {
            setPrivacyVisible(false);
          }}
        />
      )}
      {isShowPivacyPhone && (
        <ConsumeCount
          confirm={() => {
            setShowPivacyPhone(false);
            setShowCity(true);
          }}
          onCancel={() => {
            setShowPivacyPhone(false);
          }}
        />
      )}
      {isShowCity && (
        <SelectCity
          onConfirm={() => {
            setShowCity(false);
            setPrivacyVisible(true);
            setType(1);
          }}
          onCancel={() => {
            setShowCity(false);
          }}
        />
      )}
    </>
  );
};
