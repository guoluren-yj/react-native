// 新建一个函数组件
import { mergeTheme } from '@/theme';
import { Button, Drawer, Icon, Tabs } from '@ant-design/react-native';
import { Image, ScrollView, Text, View } from '@tarojs/components';
import Taro, { pxTransform, useDidShow } from '@tarojs/taro';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Platform, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import useWindowInfo from '@/utils/hooks/use-window-info';
import { StorageKeys, getStorage } from '@/utils/storage';

import CalendarView from '../list/components/calender';
import DrawerContent from '../list/components/drawer-content';
import Agreement from './components/agreement';
import DragButton from './components/drag-button';
import Empty from './components/empty';
import HomeItem from './components/home-item';

import HomeCompanyIcon from '@/assets/images/home_company_icon.png';
import EmptyIcon from '@/assets/images/home_empty.png';

import styles from './index.module.scss';

const mapStateToProps = (app: any) => ({
  app: app
});

const tabs = [{ title: '任务日历' }];

const ThemeColor = mergeTheme.colorBrand6;

const Home = () => {
  const { statusBarHeight } = useWindowInfo();

  const TopHeight =
    Platform.OS === 'ios' ? statusBarHeight - Number(pxTransform(15)) : statusBarHeight - Number(pxTransform(55));

  const [visible, setVisible] = useState<boolean>(false);
  const [visibleAgreement, setVisibleAgreement] = useState<boolean>(false);
  const [selectedTab, setSelectedTab] = useState<number>(0);
  const loginShowRef = useRef<boolean>(false);

  useDidShow(() => {
    checkLogin();
  });

  const checkLogin = async () => {
    try {
      await getStorage(StorageKeys.AppFirst);
      try {
        await getStorage(StorageKeys.Token);
      } catch {
        if (loginShowRef.current) {
          return;
        }
        loginShowRef.current = true;
        Taro.showModal({
          title: '账号未登录请登录!',
          content: '',
          confirmColor: mergeTheme.colorBrand6,
          showCancel: false,
          success: function (res) {
            if (res.confirm) {
              redirectToLogin();
            }
          }
        });
      }
    } catch {
      setVisibleAgreement(true);
    }
  };

  const redirectToLogin = () => {
    Taro.redirectTo({
      url: '/pages/user/account/login/index'
    });
  };

  const TopView = () => {
    return (
      <View className={`${styles['page-box__header']} line-bottom`} style={{ marginTop: TopHeight }}>
        <View className={`${styles['page-box__header-image']}`} onClick={() => setVisible(true)}>
          <Image className={`${styles['page-box__header-image']}`} src={HomeCompanyIcon} />
        </View>
        <View className={styles['page-box__header-title']}>这是公司名称</View>
        <View className={styles['page-box__header-image']} />
      </View>
    );
  };

  const TabView = () => {
    return (
      <View className={styles['page__top']}>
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
        <View className={styles['page__top-add']}>
          <Icon name='plus' color={ThemeColor} />
          <Text className={styles['page__top-add-title']} style={{ color: ThemeColor }}>
            任务
          </Text>
        </View>
      </View>
    );
  };

  return (
    <View style={pageStyles.container}>
      <View style={pageStyles.mainContainer}>
        <View className={styles['page-box']}>
          <TopView />
          <ScrollView
            className={styles['page']}
            style={{
              marginTop: Number(pxTransform(88)) + TopHeight
            }}
          >
            <TabView />
            <CalendarView />
            <View className={styles['page__list']}>
              <HomeItem />
              <HomeItem />
              <HomeItem />
              <HomeItem /> <HomeItem />
              <HomeItem /> <HomeItem />
              <HomeItem /> <HomeItem />
              <HomeItem />
            </View>
            <Empty src={EmptyIcon} title='今天还没有安排日程哦' />
          </ScrollView>
          <DrawerContent visible={visible} onClose={() => setVisible(false)} />
          <Agreement
            visible={visibleAgreement}
            onSuccess={(isSuccess: boolean) => {
              setVisibleAgreement(false);
              if (isSuccess) {
                redirectToLogin();
              }
            }}
          />
        </View>
      </View>
      <DragButton />
    </View>
  );
};

export default Home;

const pageStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white'
  },
  mainContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    backgroundColor: '#000'
  }
});
