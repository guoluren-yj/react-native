import { Icon, Input, Tabs } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useDidHide, useRouter } from '@tarojs/taro';
import { useEffect, useRef, useState } from 'react';
import { FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { mergeTheme } from '@/theme';
import { iconSize } from '@/utils/const';
import useWindowInfo from '@/utils/hooks/use-window-info';
import { StorageKeys, getStorage, removeStorage, setStorage } from '@/utils/storage';
import { pxTransformNumber } from '@/utils/tools';

import { tenantLeadsList as tenantLeadsListClient } from '@/services/client';
import { tenantLeadsList as tenantLeadsListClue } from '@/services/clue';

import ListItemClient from '../list/components/list-item';
import TouchableOpacityIcon from '@/components/TouchableOpacityIcon';
import Empty from '@/components/empty';
import ListItemClue from '@/pages/clue/manage/list/components/list-item';

import styles from './index.module.scss';

type PageProps = {
  pageCount: string;
};
const Page: React.FC<PageProps> = () => {
  const { statusBarHeight } = useWindowInfo();
  const insets = useSafeAreaInsets();
  const pageRouter = useRouter<PageProps>();
  const { pageCount } = pageRouter.params;
  const [refreshing, setRefreshing] = useState(false);
  const [value, setValue] = useState<string>('');
  const [list, setList] = useState<any>({
    client: [],
    clue: []
  });
  const [isHistory, setIsHistory] = useState(true);
  const [activeIndex, setActiveIndex] = useState<any>(0);
  const activeRef = useRef<number>(0);
  const [historyData, setHistoryData] = useState<string[]>([]);
  const [border, setBorder] = useState<{ borderWidth: number; borderColor: string; color?: string }>({
    borderWidth: 1,
    borderColor: '#e8e8e8'
  });

  const timeRef = useRef(false);

  const placeHolderText: any = {
    '1': '输入客户名称',
    '0': '输入线索名称'
  };

  const pageIndex = useRef<number>(1);

  // 下拉加载在1s内重复触发
  const clearTime = () => {
    timeRef.current = true;
    setTimeout(() => {
      timeRef.current = false;
    }, 1000);
  };

  // 筛选已有历史数据
  const filterHistory = (searchKey: string) => {
    const newHistoryData = historyData.filter((item) => item !== searchKey);
    if (!searchKey) {
      return;
    }
    newHistoryData.unshift(searchKey);
    return newHistoryData.slice(0, 6);
  };

  /** 加载线索列表 */
  const loadList = async (searchKey: string, isRefresh?: boolean) => {
    clearTime();
    try {
      Taro.showLoading({ title: '加载中...', mask: true });
      if (activeRef.current == 1) {
        setStorage(StorageKeys.SearchClient, filterHistory(searchKey));

        const res1 = await tenantLeadsListClient({ searchKey: searchKey, pageIndex: pageIndex.current, pageSize: 25 });
        if (!isRefresh && !res1.data?.records?.length) {
          Taro.showToast({
            title: '没有更多',
            icon: 'none',
            duration: 1500,
            mask: true
          });
          return;
        }
        Taro.hideLoading();
        setRefreshing(false);
        setList({
          client: isRefresh ? res1.data?.records : [...list.client, ...res1.data?.records],
          clue: list.clue
        });
      } else {
        setStorage(StorageKeys.SearchClue, filterHistory(searchKey));
        const res2 = await tenantLeadsListClue({ companyName: searchKey, pageIndex: pageIndex.current, pageSize: 25 });
        if (!isRefresh && !res2.data?.records?.length) {
          Taro.showToast({
            title: '没有更多',
            icon: 'none',
            duration: 1500,
            mask: true
          });
          return;
        }
        Taro.hideLoading();
        setRefreshing(false);
        setList({
          client: list.client,
          clue: isRefresh ? res2.data?.records : [...list.clue, ...res2.data?.records]
        });
      }
    } catch (error) {
      setRefreshing(false);
      return Promise.reject();
    } finally {
    }
  };

  useDidHide(() => {
    Taro.hideLoading();
  });

  useEffect(() => {
    setActiveIndex(Number(pageCount));
    activeRef.current = Number(pageCount);
    pageIndex.current = 1;
    if (activeRef.current == 1) {
      getStorage(StorageKeys.SearchClient, (data: any) => {
        setHistoryData(data || []);
      });
    } else {
      getStorage(StorageKeys.SearchClue, (data: any) => {
        setHistoryData(data || []);
      });
    }
  }, [pageCount]);

  const tabs2 = [{ title: '线索' }, { title: '客户' }];

  const onEndReached = async () => {
    if (timeRef.current) {
      return;
    }
    pageIndex.current += 1;
    loadList(value, false);
  };

  const onRefresh = () => {
    setRefreshing(true);
    pageIndex.current = 1;
    loadList(value, true);
  };

  const renderClientContent = () => {
    return (
      <FlatList
        data={list?.client}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ListItemClient row={item} key={item.id} search />}
        refreshing={refreshing}
        onEndReached={onEndReached}
        onRefresh={onRefresh}
        ListEmptyComponent={() => {
          return (
            <View className={`${styles['page__empty']} flex items-center`}>
              <Empty />
            </View>
          );
        }}
      />
    );
  };

  const renderClueContent = () => {
    return (
      <FlatList
        data={list?.clue}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ListItemClue row={item} key={item.id} />}
        refreshing={refreshing}
        onEndReached={onEndReached}
        onRefresh={onRefresh}
        ListEmptyComponent={() => {
          return (
            <View className={`${styles['page__empty']} flex items-center`}>
              <Empty />
            </View>
          );
        }}
      />
    );
  };

  return (
    <View className={`${styles['page']} flex items-center`} style={{ paddingTop: statusBarHeight }}>
      <View className={`${styles['page__header']} flex flex-row justify-between`}>
        {/* 返回箭头 */}
        <View className='mr-10'>
          <TouchableOpacityIcon
            onPress={() => {
              Taro.navigateBack({
                delta: 1
              });
            }}
          >
            <Icon name='left' color={mergeTheme.color_icon_base} size={iconSize} />
          </TouchableOpacityIcon>
        </View>
        {/* 输入框 */}
        <Input
          value={value}
          maxLength={20}
          styles={{
            prefix: { paddingLeft: pxTransformNumber(10) },
            clearIcon: {
              marginRight: pxTransformNumber(20)
            }
          }}
          placeholder={placeHolderText[activeIndex]}
          prefix={
            <Icon name='search' color={border.color ? border.color : mergeTheme.color_icon_base} size={iconSize} />
          }
          suffix={
            value ? (
              <View
                style={{
                  backgroundColor: mergeTheme.color_text_caption,
                  borderRadius: 50,
                  marginRight: pxTransformNumber(16)
                }}
              >
                <TouchableOpacityIcon
                  onPress={() => {
                    setValue('');
                    setBorder({
                      borderWidth: 1,
                      borderColor: mergeTheme.border_color_thin,
                      color: mergeTheme.color_text_caption
                    });
                    pageIndex.current = 1;
                    loadList('', true);
                  }}
                >
                  <Icon name='close' color={mergeTheme.colorWhite} size={pxTransformNumber(28)} />
                </TouchableOpacityIcon>
              </View>
            ) : null
          }
          selectionColor={border?.color}
          style={{
            maxWidth: '95%',
            backgroundColor: mergeTheme.fill_base,
            borderRadius: pxTransformNumber(10),
            ...border
          }}
          inputStyle={{
            color: border.color
          }}
          onSubmitEditing={() => {
            setIsHistory(false);
            Taro.showLoading({
              title: '加载中',
              mask: true
            });

            pageIndex.current = 1;
            loadList(value, true);
          }}
          onChangeText={(val) => {
            setValue(val?.slice(0, 20));
          }}
          onFocus={() => {
            setBorder({
              borderWidth: pxTransformNumber(2),
              borderColor: mergeTheme.color_link,
              color: mergeTheme.color_link
            });
          }}
          onBlur={() => {
            if (!value) {
              setBorder({
                borderWidth: pxTransformNumber(2),
                borderColor: mergeTheme.border_color_thin,
                color: mergeTheme.color_text_placeholder
              });
            }
          }}
        />
      </View>

      {isHistory ? (
        <View className='page-container px-32'>
          <View className='flex flex-row justify-between items-center mt-10 mb-10'>
            <Text className='text-card-content'>历史搜索</Text>
            <View
              className='flex flex-row items-center'
              style={{
                padding: pxTransformNumber(6)
              }}
              onClick={() => {
                Taro.showModal({
                  title: '提示',
                  content: '确认清空历史记录？',
                  confirmColor: mergeTheme.brand_primary,
                  success: function (res) {
                    if (res.confirm) {
                      if (activeRef.current == 1) {
                        removeStorage(StorageKeys.SearchClient);
                      } else {
                        removeStorage(StorageKeys.SearchClue);
                      }
                      setHistoryData([]);
                    } else if (res.cancel) {
                    }
                  }
                });
              }}
            >
              <Icon name='clear' size={iconSize} />
              <Text>清空</Text>
            </View>
          </View>
          {historyData && historyData?.length > 0 ? (
            historyData?.map((item: string, idx: number) => (
              <View
                key={idx}
                style={{
                  borderBottomWidth: 1,
                  borderColor: '#e8e8e8'
                }}
                onClick={() => {
                  loadList(item, true);
                  setValue(item);
                  setIsHistory(false);
                  setBorder({
                    borderWidth: 1,
                    borderColor: mergeTheme.brand_primary,
                    color: '#1679FF'
                  });
                  Taro.showLoading({
                    title: '加载中',
                    mask: true
                  });
                  setTimeout(() => {
                    Taro.hideLoading();
                  }, 3000);
                }}
              >
                <Text className='ps-16'>{item}</Text>
              </View>
            ))
          ) : (
            <View className='px-24 pt-10'>
              <Text className='text-tip'>暂无历史搜索</Text>
            </View>
          )}
        </View>
      ) : (
        <View
          style={{
            width: '100%',
            height: '100%',
            paddingBottom: Math.max(insets.bottom, pxTransformNumber(100)),
            backgroundColor: mergeTheme.colorGray3
          }}
          className='flex flex-start'
        >
          <View style={{ width: '30%', height: 40 }} className='ml-24'>
            <Tabs
              // renderTab={(item) => renderTab(item)}
              tabs={tabs2}
              page={Number(pageCount)}
              swipeable={false}
              animated={false}
              tabBarPosition='top'
              tabBarUnderlineStyle={{
                backgroundColor: mergeTheme.brand_primary,
                height: pxTransformNumber(8),
                borderRadius: pxTransformNumber(6),
                width: pxTransformNumber(40),
                marginLeft: pxTransformNumber(35)
              }}
              tabBarActiveTextColor={mergeTheme.brand_primary}
              tabBarBackgroundColor='transparent'
              styles={{
                topTabBarSplitLine: {
                  borderBottomWidth: 0
                }
              }}
              onTabClick={(tabData, index) => {
                pageIndex.current = 1;
                activeRef.current = Number(index);
                setActiveIndex(index);
                loadList(value, true);
              }}
            />
          </View>
          {/* 线索 */}
          {activeIndex === 0 ? renderClueContent() : null}
          {/* 客户 */}
          {activeIndex === 1 ? renderClientContent() : null}
        </View>
      )}
    </View>
  );
};

export default Page;
