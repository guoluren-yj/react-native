import { Icon, Input, Tabs } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useDidHide, useRouter } from '@tarojs/taro';
import { useDebounceFn } from 'ahooks';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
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
  const { t } = useTranslation(['client', 'common']);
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
    borderWidth: pxTransformNumber(2),
    borderColor: mergeTheme?.border_color_thin,
    color: mergeTheme?.color_text_placeholder
  });

  const timeRef = useRef(false);

  const placeHolderText: any = {
    '1': t('client.search.inputCustomerName'),
    '0': t('client.search.inputClueName')
  };

  const { run } = useDebounceFn(
    (val) => {
      loadList(val, true);
    },
    {
      wait: 1500
    }
  );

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
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
      if (activeRef.current == 1) {
        setStorage(StorageKeys.SearchClient, filterHistory(searchKey));

        const res1 = await tenantLeadsListClient({ searchKey: searchKey, pageIndex: pageIndex.current, pageSize: 25 });
        Taro.hideLoading();
        if (!isRefresh && !res1.data?.records?.length) {
          return;
        }
        setRefreshing(false);
        setList({
          client: isRefresh ? res1.data?.records : [...list.client, ...res1.data?.records],
          clue: list.clue
        });
      } else {
        setStorage(StorageKeys.SearchClue, filterHistory(searchKey));
        const res2 = await tenantLeadsListClue({ companyName: searchKey, pageIndex: pageIndex.current, pageSize: 25 });
        Taro.hideLoading();
        if (!isRefresh && !res2.data?.records?.length) {
          return;
        }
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
      setIsHistory(false);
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

  const tabs2 = [{ title: t('client.search.clue') }, { title: t('client.search.customer') }];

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
                      borderWidth: pxTransformNumber(2),
                      borderColor: mergeTheme.border_color_thin,
                      color: mergeTheme.color_text_placeholder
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
          // onSubmitEditing={() => {
          //   setIsHistory(false);
          //   Taro.showLoading({
          //     title: t('common:message.loading'),
          //     mask: true
          //   });

          //   pageIndex.current = 1;
          //   loadList(value, true);
          // }}
          onChangeText={(val) => {
            setValue(val?.slice(0, 20));
            setBorder({
              borderWidth: pxTransformNumber(2),
              borderColor: mergeTheme.brand_primary,
              color: mergeTheme.brand_primary
            });
            pageIndex.current = 1;
            run(val);
          }}
          onFocus={() => {
            setBorder({
              borderWidth: pxTransformNumber(2),
              borderColor: mergeTheme.brand_primary,
              color: mergeTheme.brand_primary
            });
          }}
          onBlur={() => {
            if (!value) {
              setBorder({
                borderWidth: pxTransformNumber(2),
                borderColor: mergeTheme.border_color_thin,
                color: mergeTheme.border_color_thin
              });
            }
          }}
        />
      </View>

      {isHistory ? (
        <View className='page-container px-32'>
          <View className='flex flex-row justify-between items-center mt-10 mb-10'>
            <Text className='text-card-content'>{t('client.search.historySearch')}</Text>
            <View
              className='flex flex-row items-center'
              style={{
                padding: pxTransformNumber(6)
              }}
              onClick={() => {
                Taro.showModal({
                  title: t('client.search.prompt'),
                  content: t('client.search.confirmClearHistory'),
                  confirmText: t('common:button.confirm'),
                  cancelText: t('common:button.cancel'),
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
              <Text>{t('client.search.clearHistory')}</Text>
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
                    color: mergeTheme.brand_primary
                  });
                  Taro.showLoading({
                    title: t('common:message.loading'),
                    mask: true
                  });
                }}
              >
                <Text className='ps-16'>{item}</Text>
              </View>
            ))
          ) : (
            <View className='px-24 pt-10'>
              <Text className='text-tip'>{t('client.search.noHistorySearch')}</Text>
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
          <View style={{ width: '50%', height: 40, marginBottom: pxTransformNumber(20) }} className='ml-24'>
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
                width: pxTransformNumber(70),
                marginLeft: pxTransformNumber(60)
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
