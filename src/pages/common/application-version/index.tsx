import { Button, Icon } from '@ant-design/react-native';
import { Image, ScrollView, Text, View } from '@tarojs/components';
import Taro, { pxTransform } from '@tarojs/taro';
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';

import { VERSION } from '@/constants/application';
import { mergeTheme } from '@/theme';
import fetchApi from '@/utils/http';

import HomeCompanyIcon from '@/assets/images/home_company_icon.png';

import styles from './index.module.scss';

// 判断 1.0.0 与 1.0.1 大小
function compareVersions(v1: string, v2: string) {
  const parts1 = v1.split('.').map(Number);
  const parts2 = v2.split('.').map(Number);

  const maxLength = Math.max(parts1.length, parts2.length);

  for (let i = 0; i < maxLength; i++) {
    const num1 = parts1[i] || 0;
    const num2 = parts2[i] || 0;

    if (num1 > num2) return 1;
    if (num1 < num2) return -1;
  }

  return 0;
}

const Version = () => {
  const [versionInfo, setVersionInfo] = useState<any>({});

  useEffect(() => {
    getVersion();
  }, []);

  const getVersion = async () => {
    try {
      Taro.showLoading({
        title: '加载中...'
      });
      const res = await fetchApi('POST', `/appVersion/queryLastVersion`, {
        appType: Platform.OS === 'ios' ? '2' : '1'
      });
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
          <Text className=' text-title'>CRM管理</Text>
          <Text style={{ marginTop: pxTransform(12) }} className=' text-subtitle'>
            {item.isNew ? `最新版本：${item.version}` : `当前版本：${VERSION}`}
          </Text>
        </View>
      </View>
    );
  };
  return (
    <View className='page-container'>
      <ScrollView className={styles['page-list']}>
        {renderItem(versionInfo, 0)}
        {versionInfo.isNew && renderItem(versionInfo, 1)}
        <Text className={`${styles['page-content']} text-subtitle`}>
          {versionInfo.isNew ? `最新版本更新内容：${versionInfo.upgradePoint}` : `当前已经是最新版本`}
        </Text>
      </ScrollView>
      <View className={styles['page-bottom']}>
        <Button
          type='primary'
          style={{
            borderRadius: 32
          }}
          disabled={!versionInfo.isNew}
        >
          下载安装最新版本
        </Button>
      </View>
    </View>
  );
};
export default Version;
