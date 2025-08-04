import { Button, Icon } from '@ant-design/react-native';
import { Image, ScrollView, Text, View } from '@tarojs/components';
import Taro, { pxTransform } from '@tarojs/taro';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Platform } from 'react-native';

import { VERSION } from '@/constants/application';
import { mergeTheme } from '@/theme';
import fetchApi from '@/utils/http';

import { compareVersions, loadVersion, updateAction } from '@/components/update-app/update';

import HomeCompanyIcon from '@/assets/images/home_company_icon.png';

import styles from './index.module.scss';

const Version = () => {
  const { t } = useTranslation(['user', 'common']);

  const [versionInfo, setVersionInfo] = useState<any>({});

  useEffect(() => {
    Taro.setNavigationBarTitle({ title: t('user.logoff.title') });
    getVersion();
  }, []);

  const getVersion = async () => {
    try {
      Taro.showLoading({
        title: t('common:message.loading')
      });
      const res = await loadVersion();
      if (res.result === 0) {
        let isNew = false;
        if (compareVersions(res.data.version, VERSION) > 0) {
          isNew = true;
        }
        setVersionInfo({ ...(res.data || {}), isNew });
      }
    } catch (error) {
    } finally {
      Taro.hideLoading();
    }
  };

  const renderItem = (item: any, index: number) => {
    return (
      <View key={index} className={`${styles['page-item']}`}>
        <Image src={HomeCompanyIcon} className={styles['page-item-icon']} />
        <View>
          <Text className=' text-title'>{t('user.appUpdate.item.title')}</Text>
          <Text style={{ marginTop: pxTransform(12) }} className=' text-subtitle'>
            {item.isNew
              ? `${t('user.appUpdate.item.newTitle')}${item.version}`
              : `${t('user.appUpdate.item.currentTitle')}${VERSION}`}
          </Text>
        </View>
      </View>
    );
  };
  return (
    <View className='page-container'>
      <ScrollView className={styles['page-list']}>
        {renderItem({ ...versionInfo, isNew: false }, 0)}
        {versionInfo.isNew && renderItem(versionInfo, 1)}
        <Text className={`${styles['page-content']} text-subtitle`}>
          {versionInfo.isNew
            ? `${t('user.appUpdate.versionNewTitle')}${versionInfo.upgradePoint}`
            : t('user.appUpdate.versionTitle')}
        </Text>
      </ScrollView>
      <View className={styles['page-bottom']}>
        <Button
          type='primary'
          style={{
            borderRadius: 32
          }}
          disabled={!versionInfo.isNew}
          onPress={() => updateAction(versionInfo.apkUrl, t)}
        >
          {t('user.appUpdate.downTitle')}
        </Button>
      </View>
    </View>
  );
};
export default Version;
