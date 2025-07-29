import { Icon, Tabs, WingBlank } from '@ant-design/react-native';
import { Image, Text, View } from '@tarojs/components';
import Taro, { useDidShow, useRouter } from '@tarojs/taro';
import { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StatusBar } from 'react-native';
import { useSelector } from 'react-redux';

import { PKS_CLIENT_STATUS } from '@/constants/dictionaries';
import type { RootState } from '@/store';
import { mergeTheme } from '@/theme/index';
import { iconSize } from '@/utils/const';
import useWindowInfo from '@/utils/hooks/use-window-info';
import { blockToSchema } from '@/utils/schema';
import { getSplitStr, getTextByDict, pxTransformNumber } from '@/utils/tools';

import { queryTenantCustomerBase } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import ActionBar from './components/actionBar';
import ApplicationMessage from './components/applicationMessage';
import Contact from './components/contact';
import Contract from './components/contract';
import Finance from './components/finance';
import FollowUpRecord from './components/followUpRecord';
import Materials from './components/materials';
import MissionLog from './components/mission-log';

import Gradual from '@/assets/images/gradual.png';

import styles from './index.module.scss';

const cardItemStyle = {
  width: pxTransformNumber(160),
  marginRight: pxTransformNumber(22)
};

type PageProps = {
  detailId: string;
};

const Page: React.FC<PageProps> = () => {
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const pageRouter = useRouter<PageProps>();
  const { statusBarHeight } = useWindowInfo();
  const { detailId } = pageRouter.params;
  const [activeIndex, setActiveIndex] = useState<string | undefined>('1');
  const [refreshing, setRefreshing] = useState(false);
  const [detail, setDetail] = useState<API.Client.QueryDetailRow | null>(null);
  const [schema, setSchema] = useState<any[]>([]); // 页面配置信息

  const tabs = [
    { title: '跟进记录', index: '1' },
    { title: '资料详情', index: '2' },
    { title: '任务记录', index: '3' },
    { title: '应用信息', index: '4' },
    { title: '联系人', index: '5' },
    { title: '财务', index: '6' },
    { title: '合同', index: '7' }
  ];

  /** 加载详情 */
  const loadDetail = async () => {
    try {
      if (!detailId) {
        return;
      }
      Taro.showLoading({ title: '加载中...', mask: true });
      const res = await queryTenantCustomerBase({ id: detailId });
      setDetail(res?.data ?? null);
      setRefreshing(false);
    } catch (error) {
      console.info(error);
      setRefreshing(false);
    } finally {
      Taro.hideLoading();
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadDetail();
  }, []);

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({ moduleCode: 1200000, isDetail: 1 });
      const newSchema: API.Common.SchemaConfig[] = [];
      setSchema([...newSchema, ...blockToSchema(res.data.records, 'listItem')]);
    } catch (error) {}
  };

  const onRefresh = async () => {
    setRefreshing(true);
    loadDetail();
  };

  useDidShow(() => {
    loadDetail();
  });

  return (
    <View
      className={`${styles['page']} page-container`}
      style={{ paddingTop: statusBarHeight, paddingBottom: pxTransformNumber(80) }}
    >
      {/* 顶部信号区颜色 */}
      <StatusBar
        backgroundColor={mergeTheme.colorBrand6} // 背景色
      />
      <Image src={Gradual} style={{ width: '100%', position: 'absolute', top: 0 }} />
      <View>
        <View className={styles['page__header']}>
          <View
            onClick={() => {
              Taro.navigateBack({
                delta: 1
              });
            }}
          >
            <Icon name='left' color={mergeTheme.colorGray2} size={iconSize} />
          </View>
          <View className={`${styles['page__header-title']}`}>{getSplitStr(detail?.companyName, 12)}</View>
          <View className='flex flex-row'></View>
        </View>

        {/* 客户信息卡片 */}
        <View className={`${styles['page__info-card']}`}>
          <View className={`${styles['page__info-card-row']} flex flex-row`}>
            <Text className='text-card-title' style={cardItemStyle}>
              客户阶段
            </Text>
            <Text className={`${styles['page__info-card-content']} text-card-content`}>
              {detail?.status != null ? getTextByDict(fullDict['crm.customer.stage'], `${detail?.stage}`) || '-' : '-'}
            </Text>
          </View>
          <View className={`${styles['page__info-card-row']} flex flex-row`}>
            <Text className='text-card-title' style={cardItemStyle}>
              客户类型
            </Text>
            <Text className={`${styles['page__info-card-content']} text-card-content`}>
              {detail?.companyType != null
                ? getTextByDict(fullDict['crm.customer.type'], `${detail?.companyType}`) || '-'
                : '-'}
            </Text>
          </View>
          <View className={`${styles['page__info-card-row']} flex flex-row`}>
            <Text className='text-card-title' style={cardItemStyle}>
              客户身份
            </Text>
            <Text className={`${styles['page__info-card-content']} text-card-content`}>{detail?.identityNames}</Text>
          </View>
          <View className={`${styles['page__info-card-row']} flex flex-row`}>
            <Text className='text-card-title' style={cardItemStyle}>
              客户状态
            </Text>
            <Text className={`${styles['page__info-card-content']} text-card-content`}>
              {getTextByDict(PKS_CLIENT_STATUS, `${detail?.status}`)}
            </Text>
          </View>
          <View className={`${styles['page__info-card-row']} flex flex-row`}>
            <Text className='text-card-title' style={cardItemStyle}>
              客户归属
            </Text>
            <Text className={`${styles['page__info-card-content']} text-card-content`}>
              {detail?.principalIdValue || '-'}
            </Text>
          </View>
          <View className={`${styles['page__info-card-row']} flex flex-row`}>
            <Text className='text-card-title' style={cardItemStyle}>
              客户协作人
            </Text>
            <Text className={`${styles['page__info-card-content']} text-card-content`}>
              {detail?.collaboratePersons || '-'}
            </Text>
          </View>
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
              backgroundColor: '#2660FF',
              height: 4,
              borderRadius: pxTransformNumber(6)
            }}
            tabBarActiveTextColor='#2660FF'
            tabBarBackgroundColor={mergeTheme.colorGray2}
            styles={{
              topTabBarSplitLine: {
                borderBottomWidth: 0
              }
            }}
            onTabClick={(tabData, index) => {
              setActiveIndex(tabData.index);
            }}
          />
        </WingBlank>
      </View>

      {/* tab内容区 */}
      <ScrollView
        key={activeIndex}
        style={{ height: Taro.getSystemInfoSync().windowHeight - pxTransformNumber(1000) }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <WingBlank size='lg' style={{ marginTop: pxTransformNumber(20), paddingBottom: pxTransformNumber(150) }}>
          {/* 跟进记录 */}
          {activeIndex === '1' && detail?.id && <FollowUpRecord moduleCode={1200000} detailId={detail?.id} />}
          {/* 资料详情 */}
          {activeIndex === '2' && detail?.id && <Materials moduleCode={1200000} detail={detail} />}
          {/* 任务记录 */}
          {activeIndex === '3' && detail?.id && <MissionLog moduleCode={1200000} detailId={detail?.id} />}
          {/* 应用信息 */}
          {activeIndex === '4' && detail?.id && <ApplicationMessage detail={detail} />}
          {/* 联系人 */}
          {activeIndex === '5' && detail?.id && <Contact moduleCode={1200000} detail={detail} />}
          {/* 财务 */}
          {activeIndex === '6' && detail?.id && <Finance moduleCode={1200000} detail={detail} />}
          {/* 合同 */}
          {activeIndex === '7' && detail?.id && <Contract moduleCode={1200000} detail={detail} />}
        </WingBlank>
      </ScrollView>

      {/* 操作栏 */}
      <ActionBar detail={detail} loadDetail={loadDetail} />
    </View>
  );
};

export default Page;
