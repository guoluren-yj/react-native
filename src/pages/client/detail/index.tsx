import { Button, Icon, Steps, Tabs, WingBlank } from '@ant-design/react-native';
import { Image, Picker, Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { Audio } from 'expo-av';
import { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StatusBar } from 'react-native';

import { mergeTheme } from '@/theme/index';
import { iconSize } from '@/utils/const';
import { pxTransformNumber } from '@/utils/tools';

import ActionBar from './components/actionBar';
import ApplicationMessage from './components/applicationMessage';
import Contact from './components/contact';
import Contract from './components/contract';
import Finance from './components/finance';
import FollowUpRecord from './components/followUpRecord';
import Materials from './components/materials';
import MissionLog from './components/mission-log';

import Gradual from '@/assets/images/gradual.png';

import styles from './index.module.scss';

const Page: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<string | undefined>('1');
  const [refreshing, setRefreshing] = useState(false);

  const tabs = [
    { title: '跟进记录', index: '1' },
    { title: '资料详情', index: '2' },
    { title: '任务记录', index: '3' },
    { title: '应用信息', index: '4' },
    { title: '联系人', index: '5' },
    { title: '财务', index: '6' },
    { title: '合同', index: '7' }
  ];

  const clientInfo = {
    客户阶段: '了解产品',
    客户类型: '企业',
    客户身份: '招聘服务商',
    客户状态: '已启动',
    客户归属: '张小海（10.25）',
    协作: '李白、张三'
  };
  const a = async () => {
    Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
    try {
      const { sound } = await Audio.Sound.createAsync(
        {
          uri: encodeURI(
            'https://preuploadv2.viphrm.com/filemanager/preview/?path=288572/202506/1d5c80a067a14484b6dd1d04af93b2be.mp3'
          )
        },
        { shouldPlay: true } // 或 require('./audio.mp3')
      );
      Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
      console.log(sound);
    } catch (error) {
      console.log('播放失败', error);
    }
  };
  useEffect(() => {
    console.log('123', Taro.pxTransform(10));
    // a();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);

    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  return (
    <View className={`${styles['page']} page-container`}>
      {/* 顶部信号区颜色 */}
      <StatusBar
        backgroundColor='#2660FF' // 背景色
      />
      <View>
        <Image src={Gradual} style={{ width: '100%', position: 'absolute', top: 0 }} />
        <View className={styles['page__header']}>
          <View
            onClick={() => {
              Taro.navigateBack({
                delta: 1
              });
            }}
          >
            <Icon name='left' color={mergeTheme.colorGray2} size={iconSize} />
          </View>
          <View className={`${styles['page__header-title']}`}>深圳木为科技有限公司</View>
          <View className='flex flex-row'>
            <Text className='text-line-1 fs-28 mr-10'></Text>
            <Icon name='edit' color={mergeTheme.colorGray2} />
          </View>
        </View>

        {/* 客户信息卡片 */}
        <View className={`${styles['page__info-card']} flex flex-row px-32 ps-8`} style={{ marginBottom: 0 }}>
          <View className='mr-16'>
            {Object.entries(clientInfo).map(([label, value]) => (
              <View key={label} className={`${styles['page__infor-label']} mr-10 text-tip ps-8`}>
                {label}
              </View>
            ))}
          </View>
          <View className='ml-24'>
            {Object.entries(clientInfo).map(([label, value]) => (
              <View key={label} className={`${styles['page__info-value']} text-subtitle ps-8`}>
                {value}
              </View>
            ))}
          </View>
        </View>

        {/* tab */}
        <WingBlank size='lg'>
          <Tabs
            tabs={tabs}
            swipeable={false}
            animated={false}
            tabBarPosition='top'
            distanceToChangeTab={0.1}
            tabBarUnderlineStyle={{
              backgroundColor: '#2660FF',
              height: 4,
              borderRadius: pxTransformNumber(6)
            }}
            tabBarActiveTextColor='#2660FF'
            tabBarBackgroundColor={mergeTheme.colorGray2}
            styles={{
              topTabBarSplitLine: {
                borderBottomWidth: 0
              }
            }}
            onTabClick={(tabData, index) => {
              console.log(tabData.index);
              setActiveIndex(tabData.index);
            }}
          />
        </WingBlank>
      </View>

      {/* tab内容区 */}
      <ScrollView
        key={activeIndex}
        style={{ height: Taro.getSystemInfoSync().windowHeight - pxTransformNumber(1200) }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <WingBlank size='lg' style={{ marginTop: pxTransformNumber(20), paddingBottom: pxTransformNumber(150) }}>
          {/* 跟进记录 */}
          {activeIndex === '1' && <FollowUpRecord />}
          {/* 资料详情 */}
          {activeIndex === '2' && <Materials />}
          {/* 任务记录 */}
          {activeIndex === '3' && <MissionLog />}
          {/* 应用信息 */}
          {activeIndex === '4' && <ApplicationMessage />}
          {/* 联系人 */}
          {activeIndex === '5' && <Contact />}
          {/* 财务 */}
          {activeIndex === '6' && <Finance />}
          {/* 合同 */}
          {activeIndex === '7' && <Contract />}
        </WingBlank>
      </ScrollView>

      {/* 操作栏 */}
      <ActionBar />
    </View>
  );
};

export default Page;
