import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BackHandler, Modal, Platform } from 'react-native';

import { SERVICE_H5_DOMAIN } from '@/constants/application';
import { mergeTheme } from '@/theme';
import { setFirst } from '@/utils/auth';
import { getCurrentLang } from '@/utils/i18n';
import { StorageKeys, setStorage } from '@/utils/storage';

import styles from './index.module.scss';

type TProps = {
  visible: boolean;
  onSuccess: (isSuccess: boolean) => void;
};

const Agreement = (props: TProps) => {
  const { t } = useTranslation(['user', 'common']);

  const WebViewUrl = {
    Service: {
      url: `${SERVICE_H5_DOMAIN}/#/pages/app-service/index?lang=${getCurrentLang()}`,
      title: t('user.agreement.server')
    },
    Privacy: {
      url: `${SERVICE_H5_DOMAIN}/#/pages/app-privacy/index?lang=${getCurrentLang()}`,
      title: t('user.agreement.privacy')
    }
  };
  const { visible, onSuccess } = props;
  const [visibleToast, setVisibleToast] = useState<boolean>(false);

  const renderToast = (title: string) => {
    return (
      <View className={styles['modal__toast']}>
        <Text className={styles['modal__toast-title']}>{title}</Text>
      </View>
    );
  };

  const goWeb = (site: 'Service' | 'Privacy') => {
    Taro.navigateTo({
      url: `/pages/common/webview/index?title=${WebViewUrl[site].title}&url=${encodeURIComponent(WebViewUrl[site].url)}`
    });
  };

  return (
    <Modal transparent visible={visible}>
      <View className={styles['modal__content']}>
        <View className={styles['modal__center']}>
          <Text className=' text-title'>{t('user.agreement.server')}</Text>
          <Text className={styles['modal__center-des']}>
            {t('user.agreement.des')}
            <Text
              style={{ color: mergeTheme.colorBrand6 }}
              onClick={() => {
                onSuccess(false);
                goWeb('Service');
              }}
            >
              “{t('user.agreement.server')}”
            </Text>
            {t('user.agreement.and')}
            <Text
              style={{ color: mergeTheme.colorBrand6 }}
              onClick={() => {
                onSuccess(false);
                goWeb('Privacy');
              }}
            >
              “{t('user.agreement.privacy')}”
            </Text>
            。
          </Text>
          <View className={`flex flex-row items-center line-top ${styles['modal__center-bottom']}`}>
            <Text
              className={`text-title ${styles['modal__center-bottom-title']}`}
              onClick={() => {
                if (Platform.OS === 'android') {
                  BackHandler.exitApp();
                } else {
                  setVisibleToast(true);
                  setTimeout(() => {
                    setVisibleToast(false);
                  }, 1000);
                }
              }}
            >
              {t('user.agreement.message.agreee')}
            </Text>
            <View className={styles['modal__center-bottom-line']} />
            <Text
              className={`text-title ${styles['modal__center-bottom-title']}`}
              style={{ color: mergeTheme.colorBrand6 }}
              onClick={async () => {
                onSuccess(true);
                setFirst('1');
              }}
            >
              {t('user.agreement.message.disAgree')}
            </Text>
          </View>
        </View>
        {visibleToast && renderToast('请手动退出app')}
      </View>
    </Modal>
  );
};

export default Agreement;
