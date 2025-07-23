import { Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import { useState } from 'react';
import { FlatList } from 'react-native';

import useSearchTable from '@/utils/hooks/search-table';
import useWindowInfo from '@/utils/hooks/use-window-info';
import { pxTransformNumber } from '@/utils/tools';
import { getData, resetData, setData } from '@/utils/transform';

import { tenantLeadsList } from '@/services/clue';

import ListItem from './components/list-item';
import Empty from '@/components/empty';

import styles from './index.module.scss';

const Page: React.FC = () => {
  const { statusBarHeight } = useWindowInfo();

  /** 是否下拉loading */
  const [refreshing, setRefreshing] = useState(false);

  useDidShow(() => {
    const newValue: any = getData('clueFilter');
    if (newValue) {
      const copy = JSON.parse(JSON.stringify(newValue));
      clueFilterChange(formatParams(copy));
      resetData('clueFilter');
    }
    if (getData('clueNeedRefresh')) {
      clueReload();
      resetData('clueNeedRefresh');
    }
  });

  /** 格式化参数 */
  const formatParams = (result: any) => {
    const { values, schema } = result;
    //  const FIELD_TO_SCHEMA = getFieldSchemaMap(schema);

    const extJson: any = [];
    const fixedField = ['classify', 'searchUserIds', 'groupCodes', 'lastFollow'];
    const params: any = {
      classify: values['classify']?.join(','),
      source: values['1101000,source']?.join(','),
      status: values['1101000,status']?.join(','),
      searchUserIds: values['searchUserIds']?.map((item: any) => item.dataKey)?.join(','),
      groupCodes: values['groupCodes']?.map((item: any) => item.dataKey)?.join(','),
      extJson: JSON.stringify(extJson)
    };
    if (values.lastFollow) {
      params[`${values.lastFollow}Start`] = values.lastFollow[0];
      params[`${values.lastFollow}End`] = values.lastFollow[1];
    }
    return params;
  };

  /** 加载线索列表 */
  const loadClueList = async (params: any) => {
    try {
      Taro.showLoading({ title: '加载中...', mask: true });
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
    onFilterChange: clueFilterChange,
    onReload: clueReload,
    onPageChange: cluePageChange,
    onShowSizeChange: clueShowSizeChange
  } = useSearchTable({
    service: loadClueList
  });

  /** 下拉刷新 */
  const handleRefresh = async () => {
    setRefreshing(true);
    clueReload();
  };

  /** 上拉加载 */
  const handleLoad = () => {
    if (clueLoading) {
      return;
    }
    const nextPage = (cluePagination.current ?? 0) + 1;
    if (nextPage > (cluePagination?.totalPages ?? 0)) {
      Taro.showToast({
        icon: 'none',
        title: '没有更多'
      });
      return;
    }
    cluePageChange(nextPage);
  };

  return (
    <View className={styles['page']} style={{ paddingTop: statusBarHeight }}>
      <View className='page-header'>
        <View
          className='page-header-side'
          onClick={() => {
            Taro.navigateTo({
              url: `/pages/client/search/index?pageCount=0`
            });
          }}
        >
          <Icon name='search' />
        </View>
        <View className='page-header-title'>线索管理</View>
        <View
          className='page-header-side'
          onClick={() => {
            Taro.navigateTo({ url: '/pages/clue/list-filter/index' });
          }}
        >
          <Text className='text-btn'>筛选</Text>
          <Icon name='filter' />
        </View>
      </View>

      <View className={styles['page__total']}>
        <View className='flex flex-row text-btn'>共{cluePagination.total ?? 0}条</View>
        <View
          className='flex flex-row items-center'
          onClick={() => {
            Taro.navigateTo({ url: '/pages/clue/add/index' });
          }}
        >
          <Icon className='text-link' style={{ fontSize: pxTransformNumber(32) }} name='plus-circle' />
          <Text className='text-link ml-8'>线索</Text>
        </View>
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
