import { ActionSheet, Icon, List, ListView, SwipeAction } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { pxTransform, useDidShow } from '@tarojs/taro';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, FlatList, ScrollView } from 'react-native';

import useSearchTable from '@/utils/hooks/search-table';

import { delMsg, queryByPageFromUser } from '@/services/information';

// import TrackPlayer from 'react-native-track-player';
import TabView from './components/tab';
import Alert from '@/components/alert';
import AreaPicker from '@/components/area-picker';
import CallPhone from '@/components/call-phone/call-phone';
import Empty from '@/components/empty';
import PlayerButton from '@/components/player/player-button';
import UploadButton from '@/components/upload/upload-button';

import styles from './index.module.scss';

const Information = () => {
  const { t } = useTranslation(['information', 'common']);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number>(0);
  const [deleteAlertVisible, setDeleteAlertVisible] = useState(false);
  const currentItem = useRef<any>(null);
  const [callPhoneVisible, setCallPhoneVisible] = useState<boolean>(false);
  const tabRef = useRef<any>(null);

  useDidShow(() => {
    Taro.setNavigationBarTitle({
      title: t('information.title')
    });
    refushPage();
  });

  const refushPage = () => {
    selectedCategoryId != 0 && handleRefresh(false);
    tabRef.current?.getMessageCategory();
  };

  useEffect(() => {
    Taro.eventCenter.on('MessageEvent', (data) => {
      refushPage();
    });
    return () => {
      Taro.eventCenter.off('MessageEvent');
    };
  });

  /** 是否下拉loading */
  const [refreshing, setRefreshing] = useState(false);

  /** 加载列表 */
  const loadHomeList = async (params: any) => {
    try {
      Taro.showLoading({ title: t('common:message.loading'), mask: true });

      const res = await queryByPageFromUser({
        ...params,
        messageCategoryId: selectedCategoryId
      });
      return {
        total: res?.data?.totalCount ?? 0,
        totalPages: res?.data?.totalPages ?? 0,
        list: params.pageIndex === 1 ? [...res?.data?.records] : [...informationReload, ...res?.data?.records]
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
    tableData: informationReload,
    pagination: cluePagination,
    onReload: homeReload,
    onPageChange: pageChange,
    onShowSizeChange: clueShowSizeChange
  } = useSearchTable({
    service: loadHomeList,
    disabledFirst: true // 禁止第一次网络请求
  });

  /** 下拉刷新 */
  const handleRefresh = async (isRefush = true) => {
    cluePagination.current = 1;
    setRefreshing(isRefush);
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

  const getRightActions = (item: any) => [
    {
      text: (
        <View className='flex flex-col items-center' style={{ width: pxTransform(144) }}>
          <Icon name='delete' color='#fff' />
          <Text className='fs-28 text-white '>{t('information.item.delete')}</Text>
        </View>
      ),
      onPress: () => {
        currentItem.current = item;
        setDeleteAlertVisible(true);
      },
      backgroundColor: '#F33F3F',
      style: {
        width: pxTransform(144)
      }
    }
  ];

  useEffect(() => {
    handleRefresh(false);
  }, [selectedCategoryId]);

  const selectedAction = (categoryId: number) => {
    setSelectedCategoryId(categoryId);
  };

  const deleteMessage = async () => {
    try {
      Taro.showLoading({ title: t('information.message.loading'), mask: true });
      const res = await delMsg(currentItem.current.id);
      if (res?.result === 0) {
        setTimeout(() => {
          Taro.showToast({
            icon: 'success',
            title: t('information.message.success')
          });
        }, 500);
        refushPage();
      }
    } catch (error) {
    } finally {
      Taro.hideLoading();
    }
  };

  const renderItem = (item: any) => {
    return (
      <SwipeAction right={getRightActions(item)} closeOnAction closeOnTouchOutside key={item.id}>
        <View
          className={`flex flex-col line-bottom ${styles['information-page__item']}`}
          onClick={() => {
            Taro.navigateTo({
              url: `/pages/information/detail/index?id=${item.id}`
            });
          }}
        >
          <View className='flex flex-row items-center justify-between'>
            <Text className=' text-title'>{item.title}</Text>
            <Text className=' text-placeholder'>{item.createTime}</Text>
          </View>
          <View className='flex flex-row items-center justify-between  mt-20'>
            <Text className='text-subtitle mr-24' numberOfLines={1}>
              {item.messageContent}
            </Text>
            {[1].includes(item.readStatus) && <View className={styles['information-page__item__red']} />}
          </View>
        </View>
      </SwipeAction>
    );
  };

  return (
    <View className={styles['information-page']}>
      {/* <PlayerButton
        time={45}
        url='https://preuploadv2.viphrm.com/filemanager/preview/?path=288572/202401/115114283d424960bb85eff8b17932a3.mp3'
      /> */}
      {/* <UploadButton isFile /> */}
      <TabView
        selectedAction={selectedAction}
        selectedCategoryId={selectedCategoryId}
        ref={(ref) => (tabRef.current = ref)}
      />
      <View className='flex flex-col flex-1'>
        <FlatList
          data={informationReload}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => renderItem(item)}
          refreshing={refreshing}
          onEndReached={handleLoad}
          onRefresh={handleRefresh}
          ListEmptyComponent={<Empty />}
          showsVerticalScrollIndicator={false}
        />
      </View>
      {deleteAlertVisible && (
        <Alert
          content={t('information.message.title')}
          footerButtons={[
            {
              text: t('common:button.cancel'),
              style: { color: '#999' },
              onPress: () => {
                setDeleteAlertVisible(false);
              }
            },
            {
              text: t('common:button.confirm'),
              onPress: () => {
                setDeleteAlertVisible(false);
                deleteMessage();
              }
            }
          ]}
        />
      )}
      {/* <AreaPicker /> */}
    </View>
  );
};

export default Information;
