// 新建一个函数组件
import { Button, Drawer, Icon, Tabs } from '@ant-design/react-native';
import { Image, ScrollView, Text, View } from '@tarojs/components';
import Taro, { pxTransform, useDidShow } from '@tarojs/taro';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import DrawerContent from './components/drawer-content';

import useModel from './model';

import styles from './index.module.scss';

const mapStateToProps = (app: any) => ({
  app: app
});

const statusBarHeight = Taro.getSystemInfoSync().statusBarHeight || 0;
const TopHeight =
  Platform.OS === 'ios' ? statusBarHeight - Number(pxTransform(15)) : statusBarHeight - Number(pxTransform(55));

const tabs = [{ title: '任务日历' }];

const Home = () => {
  const [visible, setVisible] = useState<boolean>(false);
  const [selectedTab, setSelectedTab] = useState<number>(0);

  const TopView = () => {
    return (
      <View className={styles['page__header']} style={{ marginTop: TopHeight }}>
        <View
          className={`${styles['page__header-image']} ${styles['page__header-image-bg']}`}
          onClick={() => setVisible(true)}
        />
        <View className={styles['page__header-title']}>这是公司名称</View>
        <View className={styles['page__header-image']} />
      </View>
    );
  };

  const TabView = () => {
    return (
      <View className={styles['page__tab']}>
        {tabs.map((item, index) => (
          <View className={styles['page__tab-tab-item']} key={index} onClick={() => setSelectedTab(index)}>
            <Text
              className={
                selectedTab === index
                  ? styles['page__tab-tab-item-title-selected']
                  : styles['page__tab-tab-item-title-unselected']
              }
            >
              {item.title}
            </Text>
            <View
              className={`${styles['page__tab-tab-item-line']} ${
                selectedTab === index
                  ? styles['page__tab-tab-item-line-selected']
                  : styles['page__tab-tab-item-line-unselected']
              }`}
            />
          </View>
        ))}
      </View>
    );
  };

  return (
    <View className={styles['page']}>
      <TopView />
      <TabView />
      <DrawerContent visible={visible} onClose={() => setVisible(false)} />
    </View>
  );
};

export default Home;
