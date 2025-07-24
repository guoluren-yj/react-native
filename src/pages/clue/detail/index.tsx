import type { RootState } from '@/store';
import { Button, Icon, Tabs, WingBlank } from '@ant-design/react-native';
import { Image, Text, View } from '@tarojs/components';
import Taro, { useDidShow, useLoad, useRouter } from '@tarojs/taro';
import { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StatusBar } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { mergeTheme } from '@/theme/index';
import { iconSize } from '@/utils/const';
import useWindowInfo from '@/utils/hooks/use-window-info';
import { getTextByDict, pxTransformNumber } from '@/utils/tools';
import { getData, resetData, setData } from '@/utils/transform';

import { queryDetail } from '@/services/clue';

import ActionBar from './components/action-bar';
import FollowUpRecord from './components/follow-up-record';
import Materials from './components/materials';
import MissionLog from './components/mission-log';

import Gradual from '@/assets/images/gradual.png';

import styles from './index.module.scss';

type PageProps = {
  detailId: string;
};

const cardItemStyle = {
  width: pxTransformNumber(160),
  marginRight: pxTransformNumber(22)
};

const Page: React.FC = () => {
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);

  const { statusBarHeight } = useWindowInfo();

  const pageRouter = useRouter<PageProps>();
  const { detailId } = pageRouter.params;

  const [activeIndex, setActiveIndex] = useState('1');
  const [refreshing, setRefreshing] = useState(false);
  const [detail, setDetail] = useState<API.Clue.QueryDetailRow | null>(null);
  const tabs = [
    { title: '跟进记录', index: '1' },
    { title: '资料详情', index: '2' },
    { title: '任务记录', index: '3' }
  ];

  useLoad(() => {
    loadDetail();
  });

  useDidShow(() => {
    if (getData('clueNeedRefresh')) {
      onRefresh();
      resetData('clueNeedRefresh');
    }
  });

  const onRefresh = async () => {
    setRefreshing(true);
    loadDetail();
  };

  /** 加载详情 */
  const loadDetail = async () => {
    try {
      Taro.showLoading({ title: '加载中...', mask: true });
      const res = await queryDetail({ id: detailId });
      setDetail(res?.data?.extra ?? null);
    } catch (error) {
      console.info(error);
    } finally {
      Taro.hideLoading();
      setRefreshing(false);
    }
  };

  return (
    <View className={`${styles['page']} page-container`} style={{ paddingTop: statusBarHeight }}>
      {/* 顶部信号区颜色 */}
      <StatusBar backgroundColor={mergeTheme.colorBrand6} />

      {/* 顶部背景图 */}
      <Image src={Gradual} style={{ position: 'absolute', top: 0, width: '100%' }} />

      {/* 导航栏 */}
      <View className='page-header bg-transparent mb-24'>
        <View
          className='page-header-side'
          onClick={() => {
            Taro.navigateBack();
          }}
        >
          <Icon name='left' color={mergeTheme.colorGray2} size={iconSize} />
        </View>
        <View className='page-header-title text-white'>{detail?.companyName ?? ''}</View>
        <View className='page-header-side'></View>
      </View>

      {/* 客户信息卡片 */}
      <View className={`${styles['page__info-card']}`}>
        <View className={`${styles['page__info-card-row']}`}>
          <Text className='text-card-title' style={cardItemStyle}>
            线索状态
          </Text>
          <Text className='text-card-content'>
            {detail?.status != null ? getTextByDict(fullDict['crm.leads.status'], `${detail?.status}`) : '-'}
          </Text>
        </View>

        <View className={`${styles['page__info-card-row']}`}>
          <Text className='text-card-title' style={cardItemStyle}>
            联系人姓名
          </Text>
          <Text className='text-card-content'>{detail?.name ?? '-'}</Text>
        </View>

        <View className={`${styles['page__info-card-row']}`}>
          <Text className='text-card-title' style={cardItemStyle}>
            手机号码
          </Text>
          <Text className='text-card-content'>{detail?.phone ?? '-'}</Text>
        </View>

        <View className={`${styles['page__info-card-row']}`}>
          <Text className='text-card-title' style={cardItemStyle}>
            联系人角色
          </Text>
          <Text className='text-card-content'>
            {detail?.roleType != null ? getTextByDict(fullDict['crm.roleType'], `${detail?.roleType}`) : '-'}
          </Text>
        </View>

        <View className={`${styles['page__info-card-row']}`}>
          <Text className='text-card-title' style={cardItemStyle}>
            线索归属
          </Text>
          <Text className='text-card-content'>{detail?.followUpName ?? '-'}</Text>
        </View>

        {detail?.isTransformCustomer === 1 && (
          <View
            className={`${styles['page__info-card-status']}`}
            onClick={() => {
              Taro.navigateTo({
                url: `/pages/clue/share-detail/index?detailId=${detail.id}&tenantCustomerId=${detail.tenantCustomerId}`
              });
            }}
          >
            已转客户
          </View>
        )}

        {detail?.isTransform === 1 && (
          <View
            className={`${styles['page__info-card-btn']} text-card-content`}
            onClick={() => {
              Taro.navigateTo({
                url: `/pages/clue/share-detail/index?tenantCustomerId=${detail.tenantCustomerId}`
              });
            }}
          >
            平台共享信息 {'>'}
          </View>
        )}
      </View>

      {/* tab */}
      <WingBlank size='lg'>
        <Tabs
          tabs={tabs}
          swipeable={false}
          animated={false}
          tabBarPosition='top'
          distanceToChangeTab={0.1}
          tabBarUnderlineStyle={{
            backgroundColor: mergeTheme.colorBrand6,
            height: 4,
            borderRadius: pxTransformNumber(6)
          }}
          tabBarActiveTextColor={mergeTheme.colorBrand6}
          tabBarBackgroundColor={mergeTheme.colorGray2}
          styles={{
            topTabBarSplitLine: {
              borderBottomWidth: 0
            }
          }}
          onTabClick={(tabData) => {
            setActiveIndex(tabData.index);
          }}
        />
      </WingBlank>

      {/* tab内容区 */}
      <ScrollView
        key={activeIndex}
        style={{ height: Taro.getSystemInfoSync().windowHeight - pxTransformNumber(1200) }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <WingBlank size='lg' style={{ marginTop: pxTransformNumber(20), paddingBottom: pxTransformNumber(150) }}>
          {/* 跟进记录 */}
          {activeIndex === '1' && <FollowUpRecord detailId={detailId} />}
          {/* 资料详情 */}
          {activeIndex === '2' && <Materials detailId={detailId} />}
          {/* 任务记录 */}
          {activeIndex === '3' && <MissionLog detailId={detailId} />}
        </WingBlank>
      </ScrollView>

      {/* 操作栏 */}
      <ActionBar
        detail={detail}
        onChange={(type) => {
          if (type === 'back') {
            setData('clueNeedRefresh', true);
            Taro.navigateBack();
            return;
          }
          loadDetail();
        }}
      />
    </View>
  );
};

export default Page;
