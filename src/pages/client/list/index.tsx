import { Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import { useRef, useState } from 'react';
import { FlatList, RefreshControl } from 'react-native';

import useSearchTable from '@/utils/hooks/search-table';
import useWindowInfo from '@/utils/hooks/use-window-info';
import { pxTransformNumber } from '@/utils/tools';
import { getData, resetData, setData } from '@/utils/transform';

import { tenantLeadsList } from '@/services/client';

import ListItem from './components/list-item';
import Empty from '@/components/empty';

import styles from './index.module.scss';

const Page: React.FC = () => {
  const { statusBarHeight } = useWindowInfo();

  /** 是否下拉loading */
  const [refreshing, setRefreshing] = useState(false);
  const currentFilter = useRef();

  useDidShow(() => {
    const newValue: any = getData('clientFilter');
    if (newValue) {
      const copy = JSON.parse(JSON.stringify(newValue));
      currentFilter.current = copy;
      clientFilterChange(formatParams(copy));
      resetData('clientFilter');
    }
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
    const { values, schema } = result;
    //  const FIELD_TO_SCHEMA = getFieldSchemaMap(schema);

    const extJson: any = [];
    let lastFollowTimeStart;
    let lastFollowTimeEnd;
    if (values.lastFollow) {
      lastFollowTimeStart = values.lastFollow[0];
      lastFollowTimeEnd = values.lastFollow[1];
    }
    const params: any = {
      customerClass: getFil(values.customerClass),
      source: getFil(values['1201000,source']),
      starRating: getFil(values['1201000,starRating']),
      searchUserIds: values['searchUserIds']?.map((item: any) => item.dataKey)?.join(','),
      groupCodes: values['groupCodes']?.map((item: any) => item.dataKey)?.join(','),
      lastFollowTimeStart,
      lastFollowTimeEnd,
      extJson: JSON.stringify(extJson)
    };

    return params;
  };

  /** 加载客户列表 */
  const loadClueList = async (params: any) => {
    try {
      Taro.showLoading({ title: '加载中...', mask: true });
      const res = await tenantLeadsList({ ...params });
      // return {
      //   total: res?.data?.totalCount ?? 0,
      //   totalPages: res?.data?.totalPages ?? 0,
      //   list: params.pageIndex === 1 ? [...res?.data?.records] : [...clueData, ...res?.data?.records]
      // };
      return {
        total: res?.data?.totalCount,
        totalPages: res.data?.totalPages,
        list: params.pageIndex === 1 ? [...res?.data?.records] : [...clientData, ...res?.data?.records]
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
    loading: clientLoading,
    tableData: clientData,
    onFilterChange: clientFilterChange,
    pagination: clientPagination,
    onReload: clientReload,
    onPageChange: cluePageChange,
    onShowSizeChange: clientShowSizeChange
  } = useSearchTable({
    service: loadClueList
  });

  /** 下拉刷新 */
  const handleRefresh = async () => {
    setRefreshing(true);
    clientReload(1, 25);
  };

  /** 上拉加载 */
  const handleLoad = () => {
    if (clientLoading) {
      return;
    }
    const nextPage = (clientPagination.current ?? 0) + 1;
    console.log('===>', nextPage, clientPagination);
    if (nextPage > (clientPagination?.totalPages ?? 0)) {
      Taro.showToast({
        icon: 'none',
        title: '没有更多'
      });
      return;
    }
    cluePageChange(nextPage);
  };

  useDidShow(() => {
    clientReload(1, 25);
  });

  return (
    <View className={styles['page']} style={{ paddingTop: statusBarHeight }}>
      <View className={styles['page__header']}>
        <View
          className='h-full flex flex-row items-center'
          onClick={() => {
            Taro.navigateTo({
              url: `/pages/client/search/index?pageCount=1`
            });
          }}
        >
          <Icon name='search' />
        </View>
        <View className={styles['page__header-title']}>客户管理</View>
        <View
          className='h-full flex flex-row items-center'
          onClick={() => {
            setData('clientFilter', currentFilter.current);
            Taro.navigateTo({ url: '/pages/client/list-filter/index' });
          }}
        >
          <Text className='text-btn'>筛选</Text>
          <Icon name='filter' />
        </View>
      </View>

      <View className={styles['page__total']}>
        <View className='flex flex-row text-btn'>共{clientPagination.total ?? 0}条</View>
        <View
          className='flex flex-row items-center'
          onClick={() => {
            Taro.navigateTo({ url: '/pages/client/add/index' });
          }}
        >
          <Icon className='text-link' style={{ fontSize: pxTransformNumber(32) }} name='plus-circle' />
          <Text className='text-link ml-8'>客户</Text>
        </View>
      </View>
      {clientData?.length === 0 && !clientLoading && <Empty />}
      <FlatList
        data={clientData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ListItem key={item.id} row={item} />}
        refreshing={refreshing}
        onEndReached={handleLoad}
        onRefresh={handleRefresh}
      />
    </View>
  );
};

export default Page;
