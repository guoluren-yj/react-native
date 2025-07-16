import { mergeTheme } from '@/theme';
import { Button, Icon } from '@ant-design/react-native';
import { Image, ScrollView, Text, View } from '@tarojs/components';
import { pxTransform } from '@tarojs/taro';
import { useState } from 'react';

import { VERSION } from '@/constants/application';

import HomeCompanyIcon from '@/assets/images/home_company_icon.png';

import styles from './index.module.scss';

type VersionType = {
  currentVerison?: string;
  isNew: boolean;
  newVerison?: string;
  versionDes?: string;
  iosDownloadUrl?: string;
  androidDownloadUrl?: string;
};

const Version = () => {
  const [version, setVersion] = useState<VersionType>({
    currentVerison: VERSION,
    isNew: false,
    newVerison: '1.0.1',
    versionDes: '\n达到撒旦撒旦撒旦撒',
    iosDownloadUrl: 'https://www.baidu.com',
    androidDownloadUrl: 'https://www.baidu.com'
  });

  const renderItem = (item: VersionType, index: number) => {
    return (
      <View key={index} className={`${styles['page-item']}`}>
        <Image src={HomeCompanyIcon} className={styles['page-item-icon']} />
        <View>
          <Text className=' text-title'>CRM管理</Text>
          <Text style={{ marginTop: pxTransform(12) }} className=' text-subtitle'>
            {item.isNew ? `最新版本：${item.newVerison}` : `当前版本：${item.currentVerison}`}
          </Text>
        </View>
      </View>
    );
  };
  return (
    <View className='page-container'>
      <ScrollView className={styles['page-list']}>
        {renderItem(version, 0)}
        {renderItem(
          {
            isNew: true,
            newVerison: '1.0.1'
          },
          1
        )}
        <Text className={`${styles['page-content']} text-subtitle`}>
          {version.isNew ? `最新版本更新内容：${version.versionDes}` : `当前已经是最新版本`}
        </Text>
      </ScrollView>
      <View className={styles['page-bottom']}>
        <Button
          type='primary'
          style={{
            borderRadius: 32
          }}
          disabled
        >
          下载安装最新版本
        </Button>
      </View>
    </View>
  );
};
export default Version;
