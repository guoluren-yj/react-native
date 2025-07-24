import { mergeTheme } from '@/theme';
import { Button, Icon, Input, Tabs } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import { useEffect, useState } from 'react';
import { RefreshControl, ScrollView } from 'react-native';

import { iconSize } from '@/utils/const';
import useWindowInfo from '@/utils/hooks/use-window-info';
import { pxTransformNumber } from '@/utils/tools';

import { tenantLeadsList as tenantLeadsListClient } from '@/services/client';
import { tenantLeadsList as tenantLeadsListClue } from '@/services/clue';

import ListItemClue from '../../clue/list/components/list-item';
import ListItemClient from '../list/components/list-item';

import styles from './index.module.scss';

type PageProps = {
  pageCount: string;
};
const Page: React.FC<PageProps> = () => {
  const { statusBarHeight } = useWindowInfo();
  const pageRouter = useRouter<PageProps>();
  const { pageCount } = pageRouter.params;
  const [refreshing, setRefreshing] = useState(false);
  const [value, setValue] = useState<string>('');
  const [list, setList] = useState<any>({
    client: [],
    clue: []
  });
  const [isHistory, setIsHistory] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | undefined>(0);
  const [historyData, setHistoryData] = useState<string[]>([]);
  const [border, setBorder] = useState<{ borderWidth: number; borderColor: string; color?: string }>({
    borderWidth: 1,
    borderColor: '#e8e8e8'
  });

  /** 加载线索列表 */
  const loadList = async (searchKey: string) => {
    try {
      Taro.showLoading({ title: '加载中...', mask: true });
      const res2 = await tenantLeadsListClue({ companyName: searchKey, pageIndex: 1, pageSize: 9999 });
      const res1 = await tenantLeadsListClient({ searchKey: searchKey, pageIndex: 1, pageSize: 9999 });
      console.log('=====>', res2.data?.records);
      setList({
        client: res1.data?.records,
        clue: res2.data?.records
      });
    } catch (error) {
      console.info(error);
      return Promise.reject();
    } finally {
      Taro.hideLoading();
      setRefreshing(false);
    }
  };

  useEffect(() => {
    setActiveIndex(Number(pageCount));
    loadList('');
  }, [pageCount]);

  const tabs2 = [{ title: '线索' }, { title: '客户' }];

  const onRefresh = async () => {
    setRefreshing(true);

    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const renderClientContent = () => {
    return (
      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        key={activeIndex}
        style={{ backgroundColor: '#fff', height: Taro.getSystemInfoSync().windowHeight - pxTransformNumber(230) }}
      >
        {list?.client?.map((item: any, idx: number) => {
          return <ListItemClient row={item} key={idx} search />;
        })}
      </ScrollView>
    );
  };

  const renderClueContent = () => {
    return (
      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        key={activeIndex}
        style={{ backgroundColor: '#fff', height: Taro.getSystemInfoSync().windowHeight - pxTransformNumber(230) }}
      >
        {list?.clue?.map((item: any, idx: number) => {
          return <ListItemClue row={item} key={idx} />;
        })}
      </ScrollView>
    );
  };

  return (
    <View className={`${styles['page']} flex justify-between items-center`} style={{ paddingTop: statusBarHeight }}>
      <View className={`${styles['page__header']} flex flex-row justify-between`}>
        {/* 返回箭头 */}
        <View
          className='mr-10'
          onClick={() => {
            Taro.navigateBack({
              delta: 1
            });
          }}
        >
          <Icon name='left' color={mergeTheme.color_icon_base} size={iconSize} />
        </View>
        {/* 输入框 */}
        <Input
          value={value}
          styles={{
            prefix: { paddingLeft: pxTransformNumber(10) },
            clearIcon: {
              marginRight: pxTransformNumber(20)
            }
          }}
          placeholder='搜索词'
          prefix={
            <Icon name='search' color={border.color ? border.color : mergeTheme.color_icon_base} size={iconSize} />
          }
          suffix={
            value ? (
              <View
                style={{
                  backgroundColor: mergeTheme.color_text_caption,
                  borderRadius: 50,
                  padding: pxTransformNumber(4),
                  marginRight: pxTransformNumber(16)
                }}
                onClick={() => {
                  setValue('');
                  setBorder({
                    borderWidth: 1,
                    borderColor: mergeTheme.border_color_thin,
                    color: mergeTheme.color_text_caption
                  });
                }}
              >
                <Icon name='close' color='#fff' size={pxTransformNumber(28)} />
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
            console.log(value);
            setIsHistory(false);
            Taro.showLoading({
              title: '加载中',
              mask: true
            });

            loadList(value);
          }}
          onChangeText={(val) => {
            setValue(val);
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
            <Text className='fs-28'>历史搜索</Text>
            <View
              className='flex flex-row items-center'
              onClick={() => {
                Taro.showModal({
                  title: '提示',
                  content: '确认清空历史记录？',
                  confirmColor: '#2660FF',
                  success: function (res) {
                    if (res.confirm) {
                      setHistoryData([]);
                      console.log('用户点击确定');
                    } else if (res.cancel) {
                      console.log('用户点击取消');
                    }
                  }
                });
              }}
            >
              <Icon name='delete' size={iconSize} />
              <Text>清空</Text>
            </View>
          </View>
          {historyData && historyData.length > 0 ? (
            historyData.map((item: string, idx: number) => (
              <View
                key={idx}
                style={{
                  borderBottomWidth: 1,
                  borderColor: '#e8e8e8'
                }}
                onClick={() => {
                  setValue(item);
                  setIsHistory(false);
                  setBorder({
                    borderWidth: 1,
                    borderColor: '#2660FF',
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
                <Text style={{ color: '#999', fontSize: pxTransformNumber(32) }} className='ps-16'>
                  {item}
                </Text>
              </View>
            ))
          ) : (
            <View className='px-24 py-24'>
              <Text style={{ color: '#ccc', fontSize: pxTransformNumber(32) }}>暂无历史搜索</Text>
            </View>
          )}
        </View>
      ) : (
        <View style={{ width: '100%' }}>
          <View style={{ width: '30%' }} className='ml-24'>
            <Tabs
              tabs={tabs2}
              page={Number(pageCount)}
              swipeable={false}
              animated={false}
              tabBarPosition='top'
              tabBarUnderlineStyle={{
                backgroundColor: '#2660FF',
                height: pxTransformNumber(8),
                borderRadius: pxTransformNumber(6),
                width: pxTransformNumber(40),
                marginLeft: pxTransformNumber(35)
              }}
              tabBarActiveTextColor='#2660FF'
              styles={{
                topTabBarSplitLine: {
                  borderBottomWidth: 0
                }
              }}
              onChange={(tabData, index) => {
                console.log('indexindex', tabData, index);
                setActiveIndex(index);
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
