import { Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import { useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList } from 'react-native';
import { useSelector } from 'react-redux';

import { APP_CODE } from '@/constants/application';
import { RootState } from '@/store';
import { mergeTheme } from '@/theme';
import useSearchTable from '@/utils/hooks/search-table';
import useWindowInfo from '@/utils/hooks/use-window-info';
import { clearObjFale, getPermission, pxTransformNumber } from '@/utils/tools';
import { getData, resetData, setData } from '@/utils/transform';

import { tenantLeadsList } from '@/services/client';

import ListItem from './components/list-item';
import TouchableOpacityIcon from '@/components/TouchableOpacityIcon';
import Empty from '@/components/empty';
import StatusBar from '@/components/status-bar';

import styles from './index.module.scss';

const Page: React.FC = () => {
  const { t } = useTranslation(['client', 'common']);
  const { statusBarHeight } = useWindowInfo();
  const btnList = useSelector((state: RootState) => state.user.functionCodeList);
  const addClient = getPermission(btnList, `${APP_CODE}10009`);

  /** 是否下拉loading */
  const [refreshing, setRefreshing] = useState(false);
  const currentFilter = useRef<any>();

  useDidShow(() => {
    const newValue: any = getData('clientFilter');
    if (newValue) {
      const copy = JSON.parse(JSON.stringify(newValue));
      currentFilter.current = copy;
      clientFilterChange(formatParams(copy));
      resetData('clientFilter');
      return;
    }
    if (getData('cleanClientFilter')) {
      currentFilter.current = null;
      clientFilterChange({}, true);
      resetData('cleanClientFilter');
      return;
    }
    clientReload(1);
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
      customerClass: getFil(values.customerClass),
      status: getFil(values.status),
      stage: getFil(values['1201000,stage']),
      source: getFil(values['1201000,source']),
      starRating: getFil(values['1201000,star_rating']),
      searchUserIds: values['searchUserIds']?.map((item: any) => item.dataKey)?.join(','),
      groupCodes: values['groupCodes']?.map((item: any) => item.dataKey)?.join(','),
      lastFollowTimeStartStr,
      lastFollowTimeEndStr
      // extJson: JSON.stringify(extJson)
    };

    return params;
  };

  /** 加载客户列表 */
  const loadClientList = async (params: any) => {
    try {
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
      const res = await tenantLeadsList(clearObjFale(params));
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
      return {
        total: 0,
        totalPages: 0,
        list: []
      };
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
    filterParams: clientFilterParams,
    pagination: clientPagination,
    onReload: clientReload,
    onPageChange: clientPageChange,
    onShowSizeChange: clientShowSizeChange
  } = useSearchTable({
    service: loadClientList,
    defaultFilterParams: {
      current: 1,
      pageSize: 25
    }
  });

  /** 是否筛选 */
  const isFilter = useMemo(() => {
    const newArr = Object.values(clientFilterParams).filter((item) => item != undefined && item !== '');
    const newFilter = Object.keys(newArr).length > 2;
    return newFilter;
  }, [clientFilterParams]);

  /** 下拉刷新 */
  const handleRefresh = async () => {
    setRefreshing(true);
    clientReload(1, 25);
  };

  /** 上拉加载 */
  const handleLoad = () => {
    if (clientLoading || clientPagination?.totalPages == 1) {
      return;
    }
    const nextPage = (clientPagination.current ?? 0) + 1;
    if (nextPage > (clientPagination?.totalPages ?? 0)) {
      Taro.showToast({
        icon: 'none',
        title: t('common:pagination.more'),
        mask: true
      });
      return;
    }
    clientPageChange(nextPage);
  };

  return (
    <View className={`${styles['page']} page-container`}>
      <StatusBar />

      <View className='page-header'>
        <View className='page-header-side'>
          <TouchableOpacityIcon
            onPress={() => {
              Taro.navigateTo({
                url: `/pages/client/search/index?pageCount=1`
              });
            }}
          >
            <Icon size='sm' name='search' />
          </TouchableOpacityIcon>
        </View>
        <View className='page-header-title'>{t('client.list.title')}</View>
        <TouchableOpacityIcon
          onPress={() => {
            setData('clientFilter', currentFilter.current);
            Taro.navigateTo({ url: '/pages/client/list-filter/index' });
          }}
        >
          <View className='page-header-side'>
            <Text style={{ color: isFilter ? mergeTheme.brand_primary : mergeTheme.baseTextBtn }}>
              {t('client.list.filter')}
            </Text>
            <Icon
              size='xs'
              style={{ color: isFilter ? mergeTheme.brand_primary : mergeTheme.baseTextBtn }}
              name='filter'
            />
          </View>
        </TouchableOpacityIcon>
      </View>

      <View className={`${styles['page__total']} bg-gray`}>
        <View className='flex flex-row text-btn'>
          {t('client.list.totalAll', { total: clientPagination.total ?? 0 })}
        </View>
        <TouchableOpacityIcon
          onPress={() => {
            if (!addClient) {
              return;
            }
            Taro.navigateTo({ url: '/pages/client/add/index' });
          }}
        >
          <View className='flex flex-row items-center' style={{ opacity: addClient ? 1 : 0.5 }}>
            <View className='flex flex-row items-center'>
              <Icon
                className='text-link'
                style={{ fontSize: pxTransformNumber(32), color: mergeTheme.brand_primary }}
                name='plus-circle'
              />
              <Text
                className='text-link ml-8'
                style={{
                  color: mergeTheme.brand_primary
                }}
              >
                {t('client.list.add')}
              </Text>
            </View>
          </View>
        </TouchableOpacityIcon>
      </View>

      <FlatList
        data={clientData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ListItem key={item.id} row={item} />}
        refreshing={refreshing}
        onEndReached={handleLoad}
        onRefresh={handleRefresh}
        ListEmptyComponent={() => {
          return (
            <View className='flex items-center'>
              <Empty />
            </View>
          );
        }}
      />
    </View>
  );
};

export default Page;
