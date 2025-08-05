// 新建一个函数组件
import { Button, Drawer, Icon, Tabs } from '@ant-design/react-native';
import { Image, ScrollView, Text, View } from '@tarojs/components';
import Taro, { pxTransform, useDidShow } from '@tarojs/taro';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Platform, StyleSheet } from 'react-native';
import { shallowEqual, useDispatch, useSelector } from 'react-redux';

import { setHomeFilter } from '@/store/reducer/home';
import { mergeTheme } from '@/theme';
import { getCid } from '@/utils/auth';
import { currentDateToUTC, formatToDate } from '@/utils/date-util';
import useSearchTable from '@/utils/hooks/search-table';
import useWindowInfo from '@/utils/hooks/use-window-info';
import { StorageKeys, getStorage } from '@/utils/storage';
import { getData, resetData } from '@/utils/transform';

import { queryTaskRecordByHomePage } from '@/services/home';

import CalendarView from '../list/components/calender';
import DrawerContent from '../list/components/drawer-content';
import Agreement from './components/agreement';
import DragButton from './components/drag-button';
import HomeItem from './components/home-item';
import Alert from '@/components/alert';
import Empty from '@/components/empty';
import StatusBar from '@/components/status-bar';

import { getHomeFilterReq, getMessageCategory } from './model';

import HomeCompanyIcon from '@/assets/images/home_company_icon.png';

import styles from './index.module.scss';

const mapStateToProps = ({ user, home }: any) => ({
  user: user,
  homeFilter: home.homeFilter
});

const Home = () => {
  const { t } = useTranslation(['home', 'common', 'login']);
  const tabs = [{ title: t('home.list.calendarTask') }];
  const ThemeColor = mergeTheme.brand_primary;

  const { statusBarHeight } = useWindowInfo();
  const { user, homeFilter } = useSelector(mapStateToProps, shallowEqual);
  const [visible, setVisible] = useState<boolean>(false);
  const [visibleAgreement, setVisibleAgreement] = useState<boolean>(false);
  const [selectedTab, setSelectedTab] = useState<number>(0);
  const loginShowRef = useRef<boolean>(false);
  const [loginVisible, setLoginVisible] = useState<boolean>(false);
  const selectDayRef = useRef<string>('');
  const dispatch = useDispatch();
  /** 是否筛选 */
  const [isFilter, setIsFilter] = useState<boolean>(false);
  const calenderRef = useRef<any>(null);

  useDidShow(() => {
    Taro.setNavigationBarTitle({ title: t('home.title') });
    if (getData('cleanHomeFilter')) {
      dispatch(
        setHomeFilter({
          userType: [],
          taskStatus: [],
          searchUserIds: [],
          groupCodes: []
        })
      );
      resetData('cleanHomeFilter');
      return;
    }
    checkLogin();
  });

  useEffect(() => {
    const newParams = getHomeFilterReq(homeFilter);
    const newArr = Object.values(newParams).filter((item) => item != undefined);
    const newFilter = Object.keys(newArr).length > 0;
    setIsFilter(newFilter);
    setTimeout(() => {
      !newFilter && calenderRef.current?.loadData();
    }, 500);
    !newFilter && handleRefresh(false);
    getMessageCategory();
  }, [homeFilter]);

  /** 是否下拉loading */
  const [refreshing, setRefreshing] = useState(false);

  /** 加载列表 */
  const loadHomeList = async (params: any) => {
    try {
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
      let newParams = {
        ...params,
        taskTime: selectDayRef.current,
        ...getHomeFilterReq(homeFilter)
      };

      const res = await queryTaskRecordByHomePage(newParams);
      return {
        total: res?.data?.totalCount ?? 0,
        totalPages: res?.data?.totalPages ?? 0,
        list: params.pageIndex === 1 ? [...res?.data?.records] : [...homeData, ...res?.data?.records]
      };
    } catch (error) {
      console.info(error);
      return Promise.reject();
    } finally {
      Taro.hideLoading();
      setRefreshing(false);
    }
  };

  /** 层级表格 */
  const {
    loading: loading,
    tableData: homeData,
    pagination: cluePagination,
    onReload: homeReload,
    onPageChange: pageChange,
    onShowSizeChange: clueShowSizeChange
  } = useSearchTable({
    service: loadHomeList,
    disabledFirst: true
  });

  /** 下拉刷新 */
  const handleRefresh = async (isRefresh: boolean = true) => {
    cluePagination.current = 1;
    setRefreshing(isRefresh);
    homeReload();
  };

  /** 上拉加载 */
  const handleLoad = () => {
    if (loading || !cluePagination?.totalPages || cluePagination?.totalPages <= 1) {
      return;
    }
    const nextPage = (cluePagination.current ?? 0) + 1;
    if (nextPage > (cluePagination?.totalPages ?? 0)) {
      Taro.showToast({
        icon: 'none',
        title: t('common:pagination.more')
      });
      return;
    }
    pageChange(nextPage);
  };

  const currentSelectDayAction = (day: string) => {
    selectDayRef.current = formatToDate(`${day}`);
    handleRefresh(false);
  };

  const checkLogin = async () => {
    const appFirstRes = await getStorage(StorageKeys.AppFirst);
    if (!appFirstRes) {
      setVisibleAgreement(true);
      return;
    }
    const tenantIdRes = await getStorage(StorageKeys.TenantId);
    if (!tenantIdRes) {
      showLoginAlert();
      return;
    }
    handleRefresh(false);
    calenderRef.current?.loadData();
    getMessageCategory();
  };

  const showLoginAlert = () => {
    if (loginShowRef.current) {
      return;
    }
    loginShowRef.current = true;
    setLoginVisible(true);
  };

  const redirectToLogin = () => {
    setLoginVisible(false);
    Taro.redirectTo({
      url: '/pages/user/account/login/index'
    });
  };

  const TopView = () => {
    return (
      <View className={`${styles['page-box__header']} line-bottom`}>
        <View className={`${styles['page-box__header-image-box']}`} onClick={() => setVisible(true)}>
          <Image
            className={`${styles['page-box__header-image-box-image']}`}
            src={user?.tenantInfo?.logoUrl || HomeCompanyIcon}
          />
        </View>
        {/* <View className={styles['page-box__header-title']}>{user?.companyInfo?.companyName}</View> */}
        <View className={styles['page-box__header-title']}>{t('home.title')}</View>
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
                className={styles['page__tab-tab-item-title']}
                style={{ color: selectedTab === index ? ThemeColor : '#000' }}
              >
                {item.title}
              </Text>
              <View
                className={`${styles['page__tab-tab-item-line']}`}
                style={{ backgroundColor: selectedTab === index ? ThemeColor : 'unset' }}
              />
            </View>
          ))}
        </View>
        {/* <View
          className={styles['page__top-add']}
          onClick={() => {
            Taro.navigateTo({ url: '/pages/clue/task/index' });
          }}
        >
          <Icon name='plus' color={ThemeColor} />
          <Text className={styles['page__top-add-title']} style={{ color: ThemeColor }}>
            任务
          </Text>
        </View> */}
      </View>
    );
  };

  return (
    <View style={pageStyles.container}>
      <StatusBar />
      <DragButton />
      <View style={{ ...pageStyles.mainContainer, paddingTop: statusBarHeight }}>
        <View className={styles['page-box']}>
          <TopView />
          <View className={styles['page']}>
            <TabView />
            <CalendarView
              isFilter={isFilter}
              currentSelectAction={currentSelectDayAction}
              ref={(ref) => (calenderRef.current = ref)}
            />
            <View className={styles['page__line']} />
            <View className={`${styles['page__list']}`}>
              <FlatList
                data={homeData}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <HomeItem key={item.id} row={item} />}
                refreshing={refreshing}
                onEndReached={handleLoad}
                onRefresh={handleRefresh}
                ListEmptyComponent={<Empty title={t('home.list.empty.title')} />}
                showsVerticalScrollIndicator={false}
              />
            </View>
          </View>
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
          {loginVisible && (
            <Alert
              content={t('login:login.noLogin')}
              footerButtons={[
                {
                  text: t('common:button.confirm'),
                  onPress: () => {
                    redirectToLogin();
                  }
                }
              ]}
            />
          )}
        </View>
      </View>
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
    backgroundColor: 'white',
    zIndex: -1
  }
});
