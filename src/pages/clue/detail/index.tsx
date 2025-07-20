import { Button, Icon, Tabs, WingBlank } from '@ant-design/react-native';
import { Image, Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StatusBar } from 'react-native';

import { mergeTheme } from '@/theme/index';
import { iconSize } from '@/utils/const';
import useWindowInfo from '@/utils/hooks/use-window-info';
import { pxTransformNumber } from '@/utils/tools';

import ActionBar from './components/actionBar';
import FollowUpRecord from './components/followUpRecord';
import Materials from './components/materials';
import MissionLog from './components/mission-log';

import Gradual from '@/assets/images/gradual.png';

import styles from './index.module.scss';

const Page: React.FC = () => {
  const { statusBarHeight } = useWindowInfo();

  const [activeIndex, setActiveIndex] = useState<string | undefined>('1');
  const [refreshing, setRefreshing] = useState(false);

  const tabs = [
    { title: '跟进记录', index: '1' },
    { title: '资料详情', index: '2' },
    { title: '任务记录', index: '3' }
  ];

  const cardConfig = [
    {
      title: '线索状态',
      key: '1'
    },
    {
      title: '联系人姓名',
      key: '2'
    },
    {
      title: '手机号码',
      key: '3'
    },
    {
      title: '联系人角色',
      key: '4'
    },
    {
      title: '线索归属',
      key: '5'
    }
  ];

  const onRefresh = async () => {
    setRefreshing(true);

    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  return (
    <View className={`${styles['page']} page-container`} style={{ paddingTop: statusBarHeight }}>
      {/* 顶部信号区颜色 */}
      <StatusBar backgroundColor={mergeTheme.colorBrand6} />

      {/* 基本信息 */}
      <View>
        <Image src={Gradual} style={{ position: 'absolute', top: 0, width: '100%' }} />

        <View className={styles['page__header']}>
          <View
            onClick={() => {
              Taro.navigateBack();
            }}
          >
            <Icon name='left' color={mergeTheme.colorGray2} size={iconSize} />
          </View>
          <View className={`${styles['page__header-title']}`}>深圳木为科技有限公司</View>
          <View></View>
        </View>

        {/* 客户信息卡片 */}
        <View className={`${styles['page__info-card']}`}>
          {cardConfig.map((item) => {
            return (
              <View className={`${styles['page__info-card-row']}`} key={item.key}>
                <View
                  className='text-card-title'
                  style={{ width: pxTransformNumber(150), marginRight: pxTransformNumber(22) }}
                >
                  线索状态:
                </View>
                <Text className='text-card-content'>初步意见</Text>
              </View>
            );
          })}

          <View className={`${styles['page__info-card-status']}`}>已转客户</View>
          <View className={`${styles['page__info-card-btn']}`}>平台共享信息&nbsp;</View>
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
              backgroundColor: mergeTheme.colorBrand6,
              height: 4,
              borderRadius: pxTransformNumber(6)
            }}
            tabBarActiveTextColor={mergeTheme.colorBrand6}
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
        </WingBlank>
      </ScrollView>

      {/* 操作栏 */}
      <ActionBar />
    </View>
  );
};

export default Page;
