import { Text, View } from '@tarojs/components';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Linking, Platform } from 'react-native';
import { PERMISSIONS, RESULTS, check, request } from 'react-native-permissions';
import { useSelector } from 'react-redux';

import { APP_CODE } from '@/constants/application';
import { RootState } from '@/store';
import { getPermission } from '@/utils/tools';

import AlertModal from '@/components/alert';
import ModalPopup from '@/components/modal-popup-select';

import PrivacyPhone from '../privacy-phone';

import styles from './index.module.scss';

{
  /* <CallPhone visible={callPhoneVisible} phone={row.phone} onCancel={() => setCallPhoneVisible(false)} /> */
}
type BaseInfo = {
  phone: string; // 客户手机号
  id: string; // 线索或客户id
  bizType: string; // 业务类型 1 线索 2 客户
};

type TProps = {
  baseInfo: BaseInfo; // 客户手机号
  visible: boolean;
  onCancel: () => void;
};
export default (props: TProps) => {
  const btnList = useSelector((state: RootState) => state.user.functionCodeList);
  const callPrivacy = getPermission(btnList, `${APP_CODE}100049`);
  const { t } = useTranslation(['components', 'common']);
  const { baseInfo, onCancel, visible } = props;
  const { phone } = baseInfo;
  const [isPermission, setPermission] = useState<boolean>(false); // 是否显示获取权限弹窗
  const [privacyVisible, setPrivacyVisible] = useState<boolean>(false); // 是否显示获取权限弹窗
  const currentPhone = useRef<string>(phone);
  const [isShowPivacyPhone, setShowPivacyPhone] = useState<boolean>(false); // 是否30天内
  const [isShowCity, setShowCity] = useState<boolean>(false); // 选择城市
  const [type, setType] = useState<number>(0); // 0 生成虚拟号 1拨打虚拟号
  const [currentMenus, setCurrentMenus] = useState<any[]>([]); // menus

  useEffect(() => {
    currentPhone.current = phone;
  }, [phone]);

  useEffect(() => {
    let menus = [];
    let directCall = { dataKey: '1', dataValue: t('components:callPhone.directCall') };
    if (callPrivacy) {
      menus = [{ dataKey: '0', dataValue: t('components:callPhone.privacyPhoneCall') }, directCall];
    } else {
      menus = [directCall];
    }
    setCurrentMenus(menus);
  }, [callPrivacy]);

  const checkPermiss = async () => {
    const res1 = await check(PERMISSIONS.ANDROID.CALL_PHONE);
    if (res1 === RESULTS.DENIED) {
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
        Alert.alert(t('components:callPhone.needCallPhonePermission'), t('components:callPhone.goSettingPre'), [
          { text: t('components:callPhone.cancel'), style: 'cancel' },
          { text: t('components:callPhone.goSetting'), onPress: () => Linking.openSettings() }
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
          headerText={t('components:callPhone.title')}
          list={currentMenus}
          onConfirm={(res: any) => {
            showActionSheet(res[0].dataKey);
          }}
          onCancel={onCancel}
        />
      )}
      {isPermission && (
        <AlertModal
          content={t('components:callPhone.needCallPhonePermissionAlert')}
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
          baseInfo={baseInfo}
          calllAction={(newPhone: string) => {
            currentPhone.current = newPhone;
            call();
          }}
          onCancel={() => {
            setPrivacyVisible(false);
          }}
        />
      )}
    </>
  );
};
