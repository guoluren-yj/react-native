import { Image, Text, View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList } from 'react-native';
import RNWebView from 'react-native-webview';
import { shallowEqual, useDispatch, useSelector } from 'react-redux';

import { setHomeFilter } from '@/store/reducer/home';
import { mergeTheme } from '@/theme';
import { formatToDate } from '@/utils/date-util';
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
import TouchableOpacityIcon from '@/components/TouchableOpacityIcon';
import Alert from '@/components/alert';
import Empty from '@/components/empty';
import Tabs from '@/components/tabs';

import { getHomeFilterReq, getMessageCategory } from './model';

import HomeCompanyIcon from '@/assets/images/home_company_icon.png';

import styles from './index.module.scss';

const mapStateToProps = ({ user, home }: any) => ({
  user: user,
  homeFilter: home.homeFilter
});

const Home = () => {
  const { t } = useTranslation(['home', 'common', 'user']);
  const taskTab = { title: t('home.list.calendarTask'), index: '1' };
  const [tabs, setTabs] = useState<any>([]);

  const { statusBarHeight } = useWindowInfo();
  const { user, homeFilter } = useSelector(mapStateToProps, shallowEqual);
  const [visible, setVisible] = useState<boolean>(false);
  const [visibleAgreement, setVisibleAgreement] = useState<boolean>(false);
  const [selectedTab, setSelectedTab] = useState<string | undefined>('1');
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
    getTabs();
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
      <View className='page-header'>
        <View className='page-header-side'>
          <TouchableOpacityIcon onPress={() => setVisible(true)}>
            <Image
              className={`${styles['page__header-image']} border-outline`}
              src={user?.tenantInfo?.logoUrl || HomeCompanyIcon}
            />
          </TouchableOpacityIcon>
        </View>
        <View className='page-header-title'>{t('home.title')}</View>
        <View className='page-header-side'></View>
      </View>
    );
  };

  const TabView = () => {
    return (
      <View className={styles['page__top']}>
        <Tabs tabs={tabs} selectedTab={selectedTab} setSelectedTab={(index: any) => setSelectedTab(index)} />
      </View>
    );
  };

  // 处理tab
  const getTabs = () => {
    setTimeout(() => {
      const arr: any[] = [];
      arr.push(taskTab);
      const res = {
        data: [
          {
            tabCode: 'test_01',
            tabName: '统计',
            functionCode: '',
            url: `https://dataplatform.viphrm.com:4836/webroot/decision/view/form?viewlet=%25E5%25BC%2580%25E5%258F%2591%25E7%259B%25AE%25E5%25BD%2595%252FCRM%25E6%25B5%258B%25E8%25AF%2595%252FCRM%25E6%2595%25B0%25E6%258D%25AE%25E7%25BB%259F%25E8%25AE%25A1%25E8%25A1%25A8.frm&ref_t=design&ref_c=ad2a2dbb-1924-4582-a6ee-f98ff24c7129`
          }
        ]
      };

      const menus: any[] = res.data || [];

      menus.length > 0 &&
        menus.forEach((element, index) => {
          arr.push({
            title: element.tabName,
            index: `${index + 2}`,
            url: element.url
          });
        });
      setTabs(arr);
    }, 3000);
  };

  return (
    <View className={styles['container']}>
      <DragButton />
      <View className={styles['container__main']} style={{ paddingTop: statusBarHeight }}>
        <View className='flex-1'>
          <TopView />
          <View className={styles['page']}>
            <TabView />
            {selectedTab === '1' && (
              <>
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
              </>
            )}
            {selectedTab != '1' && (
              <RNWebView
                source={{
                  uri: tabs.find((item: any) => item.index === selectedTab)?.url
                }}
                originWhitelist={['*']}
                javaScriptEnabled
                incognito // 清缓存
              />
            )}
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
              content={t('user:login.noLogin')}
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
