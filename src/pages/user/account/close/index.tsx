import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { pxTransform } from '@tarojs/taro';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { mergeTheme } from '@/theme';
import { clearLoginCache, goLogin } from '@/utils/hooks/use-login/helper';
import fetchApi from '@/utils/http';

import styles from './index.module.scss';

const LogoffAccount = () => {
  const { t } = useTranslation(['user', 'common']);

  useEffect(() => {
    Taro.setNavigationBarTitle({ title: t('user.logoff.title') });
  }, []);
  const reset = async () => {
    try {
      Taro.showLoading({
        title: t('user.logoff.message.loading')
      });
      const res = await fetchApi('POST', `/personalCenter/cancelAccount`);
      if (res.result === 0) {
        Taro.showToast({
          title: t('user.logoff.message.success'),
          icon: 'none',
          duration: 1500
        });
        setTimeout(() => {
          goLogin();
          clearLoginCache();
        }, 1000);
      }
    } catch (error) {
    } finally {
      Taro.hideLoading();
    }
  };
  const onButtonClick = () => {
    Taro.showModal({
      title: t('user.logoff.message.title'),
      content: '',
      confirmText: t('common:button.confirm'),
      cancelText: t('common:button.cancel'),
      confirmColor: mergeTheme.colorBrand6,
      success: function (res) {
        if (res.confirm) {
          reset();
        } else if (res.cancel) {
        }
      }
    });
  };

  return (
    <View className={`${styles['page']} 'page-container'`}>
      <Text className={`${styles['page-top']} text-title`}>{t('user.logoff.title')}</Text>
      <Text className='text-subtitle px-32' style={{ lineHeight: Number(pxTransform(45)) }}>
        {t('user.logoff.content.title')}
      </Text>
      <View className={styles['page-bottom']}>
        <View className={`${styles['page-bottom-title-box']} line-bottom`}>
          <Text className={styles['page-bottom-title-box-title']}>{t('user.logoff.content.tips')}</Text>
        </View>
        <Button
          type='primary'
          style={{
            borderRadius: 32,
            borderWidth: 0,
            backgroundColor: '#F33F3F'
          }}
          onPress={onButtonClick}
        >
          {t('common:button.confirm')}
        </Button>
      </View>
    </View>
  );
};
export default LogoffAccount;
