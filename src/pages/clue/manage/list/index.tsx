import { Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useDidHide, useDidShow, useLoad } from '@tarojs/taro';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList } from 'react-native';
import { useSelector } from 'react-redux';

import { APP_CODE } from '@/constants/application';
import { RootState } from '@/store';
import { mergeTheme } from '@/theme';
import useSearchTable from '@/utils/hooks/search-table';
import useWindowInfo from '@/utils/hooks/use-window-info';
import { getPermission, pxTransformNumber } from '@/utils/tools';
import { getData, resetData, setData } from '@/utils/transform';

import { tenantLeadsList } from '@/services/clue';

import ListItem from './components/list-item';
import TouchableOpacityIcon from '@/components/TouchableOpacityIcon';
import Empty from '@/components/empty';

import styles from './index.module.scss';

const Page: React.FC = () => {
  const { statusBarHeight } = useWindowInfo();
  const { t } = useTranslation(['clue', 'common']);
  const btnList = useSelector((state: RootState) => state.user.functionCodeList);

  /** 是否下拉loading */
  const [refreshing, setRefreshing] = useState(false);
  const currentFilter = useRef<any>();
  const addClue = getPermission(btnList, `${APP_CODE}100037`);
  const isShowPage = useRef(false);

  useDidShow(() => {
    isShowPage.current = true;
    const newValue: any = getData('clueFilter');
    if (newValue) {
      const copy = JSON.parse(JSON.stringify(newValue));
      currentFilter.current = copy;
      clueFilterChange(formatParams(copy));
      resetData('clueFilter');
      return;
    }
    if (getData('clueNeedRefresh')) {
      clueReload(1);
      resetData('clueNeedRefresh');
      return;
    }
    if (getData('cleanClueFilter')) {
      currentFilter.current = null;
      clueFilterChange({}, true);
      resetData('cleanClueFilter');
      return;
    }
    clueReload(1);
  });

  useDidHide(() => {
    isShowPage.current = false;
  });

  const getFil = (item: any[]) => {
    let newItem;
    if (item) {
      newItem = item?.join(',');
      if (item.length === 1) {
        newItem = item[0] === '-1' ? undefined : newItem;
      }
    }
    return newItem;
  };

  /** 格式化参数 */
  const formatParams = (result: any) => {
    const { values } = result;
    let lastFollowTimeStartStr;
    let lastFollowTimeEndStr;
    if (values.lastFollow) {
      lastFollowTimeStartStr = values.lastFollow[0];
      lastFollowTimeEndStr = values.lastFollow[1];
    }
    const params: any = {
      classify: getFil(values.classify),
      source: getFil(values['1101000,source']),
      status: getFil(values['1101000,status']),
      searchUserIds: values['searchUserIds']?.map((item: any) => item.dataKey)?.join(','),
      orgIds: values['groupCodes']?.map((item: any) => item.dataKey)?.join(','),
      lastFollowTimeStartStr,
      lastFollowTimeEndStr
    };

    return params;
  };

  /** 加载线索列表 */
  const loadClueList = async (params: any) => {
    try {
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
      const res = await tenantLeadsList({ ...params });
      return {
        total: res?.data?.totalCount ?? 0,
        totalPages: res?.data?.totalPages ?? 0,
        list: params.pageIndex === 1 ? [...res?.data?.records] : [...clueData, ...res?.data?.records]
      };
    } catch (error) {
      console.info(error);
      return Promise.reject();
    } finally {
      Taro.hideLoading();
      setRefreshing(false);
    }
  };

  /** 表格 */
  const {
    loading: clueLoading,
    tableData: clueData,
    pagination: cluePagination,
    filterParams: clueFilterParams,
    onFilterChange: clueFilterChange,
    onReload: clueReload,
    onPageChange: cluePageChange,
    onShowSizeChange: clueShowSizeChange
  } = useSearchTable({
    service: loadClueList,
    defaultFilterParams: {
      current: 1,
      pageSize: 25
    }
  });

  /** 是否筛选 */
  const isFilter = useMemo(() => {
    const newArr = Object.values(clueFilterParams).filter((item) => item != undefined);
    const newFilter = Object.keys(newArr).length > 2;
    return newFilter;
  }, [clueFilterParams]);

  /** 下拉刷新 */
  const handleRefresh = async () => {
    setRefreshing(true);
    clueReload(1);
  };

  /** 上拉加载 */
  const handleLoad = () => {
    if (clueLoading || isShowPage.current === false) {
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
    cluePageChange(nextPage);
  };

  return (
    <View className={styles['page']} style={{ paddingTop: statusBarHeight }}>
      <View className={styles['page__header']}>
        <TouchableOpacityIcon
          onPress={() => {
            Taro.navigateTo({
              url: `/pages/client/search/index?pageCount=0`
            });
          }}
        >
          <View className='page-header-side'>
            <Icon size='sm' name='search' />
          </View>
        </TouchableOpacityIcon>

        <View className={styles['page__header-title']}>{t('manage.list.title')}</View>

        <TouchableOpacityIcon
          onPress={() => {
            setData('clueFilter', currentFilter.current);
            Taro.navigateTo({ url: '/pages/clue/manage/list-filter/index' });
          }}
        >
          <View className='page-header-side'>
            <Text className='text-btn' style={{ color: isFilter ? mergeTheme.brand_primary : mergeTheme.baseTextBtn }}>
              {t('manage.list.filter')}
            </Text>
            <Icon
              size='xs'
              style={{ color: isFilter ? mergeTheme.brand_primary : mergeTheme.baseTextBtn }}
              name='filter'
            />
          </View>
        </TouchableOpacityIcon>
      </View>

      <View className={styles['page__total']}>
        <View className='flex flex-row text-btn'>
          {t('common:pagination.total', { total: cluePagination.total ?? 0 })}
        </View>
        <TouchableOpacityIcon
          onPress={() => {
            if (!addClue) {
              return;
            }
            Taro.navigateTo({ url: '/pages/clue/manage/add/index' });
          }}
        >
          <View className='flex flex-row items-center disabled h-full' style={{ opacity: addClue ? 1 : 0.5 }}>
            <Icon
              className='text-link'
              style={{ fontSize: pxTransformNumber(32), color: mergeTheme.brand_primary }}
              name='plus-circle'
            />
            <Text className='text-link ml-8' style={{ color: mergeTheme.brand_primary }}>
              {t('manage.list.add')}
            </Text>
          </View>
        </TouchableOpacityIcon>
      </View>

      {clueData?.length === 0 && !clueLoading && <Empty />}

      <FlatList
        data={clueData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ListItem key={item.id} row={item} hasBtn />}
        refreshing={refreshing}
        onEndReached={handleLoad}
        onRefresh={handleRefresh}
      />
    </View>
  );
};

export default Page;
