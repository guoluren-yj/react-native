import { Button, Icon, Steps, Tabs, WingBlank } from '@ant-design/react-native';
import { Image, Picker, Text, View } from '@tarojs/components';
import Taro, { useDidShow, useLoad, useRouter } from '@tarojs/taro';
import { Audio } from 'expo-av';
import { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StatusBar } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { mergeTheme } from '@/theme/index';
import { iconSize } from '@/utils/const';
import { formatToMinute } from '@/utils/date-util';
import useWindowInfo from '@/utils/hooks/use-window-info';
import { blockToSchema } from '@/utils/schema';
import { getTextByDict, pxTransformNumber } from '@/utils/tools';

import { queryCustomerContactDetail } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import FollowUpRecord from '../../components/followUpRecord';

import ActionBar from './actionBar';

import Gradual from '@/assets/images/gradual.png';

import styles from './index.module.scss';

const cardItemStyle = {
  width: pxTransformNumber(160),
  marginRight: pxTransformNumber(22)
};

type PageProps = {
  id: string;
  clientDetail: any;
};

const Page: React.FC<PageProps> = () => {
  const { statusBarHeight } = useWindowInfo();
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const pageRouter = useRouter<PageProps>();
  const { id, clientDetail } = pageRouter.params;
  const [activeIndex, setActiveIndex] = useState<string | undefined>('1');
  const [refreshing, setRefreshing] = useState(false);
  const [detail, setDetail] = useState<any>(null);
  const [schema, setSchema] = useState<any[]>([]); // 页面配置信息

  /** 加载详情 */
  const loadDetail = async () => {
    try {
      Taro.showLoading({ title: '加载中...', mask: true });
      const res = await queryCustomerContactDetail({ id: id });
      setDetail(res?.data ?? null);
    } catch (error) {
      console.info(error);
    } finally {
      Taro.hideLoading();
      setRefreshing(false);
    }
  };

  useDidShow(() => {
    loadDetail();
  });

  const onRefresh = async () => {
    setRefreshing(true);
    loadDetail();
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  return (
    <View
      className={`${styles['page']} page-container`}
      style={{ paddingTop: statusBarHeight, paddingBottom: pxTransformNumber(80) }}
    >
      {/* 顶部信号区颜色 */}
      <StatusBar
        backgroundColor={mergeTheme.colorBrand6} // 背景色
      />
      <View>
        <Image src={Gradual} style={{ width: '100%', position: 'absolute', top: 0 }} />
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
          <View className={`${styles['page__header-title']}`}>{detail?.name}</View>
          <View className='flex flex-row'></View>
        </View>

        {/* 信息卡片 */}
        <View className={`${styles['page__info-card']}`}>
          <View className={`${styles['page__info-card-row']} flex flex-row`}>
            <Text className='text-card-title' style={cardItemStyle}>
              角色
            </Text>
            <Text className={`${styles['page__info-card-content']} text-card-content`}>
              {getTextByDict(fullDict['crm.roleType'], `${detail?.roleType}`) || '-'}
            </Text>
          </View>
          <View className={`${styles['page__info-card-row']} flex flex-row`}>
            <Text className='text-card-title' style={cardItemStyle}>
              手机号码
            </Text>
            <Text className={`${styles['page__info-card-content']} text-card-content`}>{detail?.phone}</Text>
          </View>
          <View className={`${styles['page__info-card-row']} flex flex-row`}>
            <Text className='text-card-title' style={cardItemStyle}>
              邮箱
            </Text>
            <Text className={`${styles['page__info-card-content']} text-card-content`}>{detail?.email || '-'}</Text>
          </View>
          <View className={`${styles['page__info-card-row']} flex flex-row`}>
            <Text className='text-card-title' style={cardItemStyle}>
              创建时间
            </Text>
            <Text className={`${styles['page__info-card-content']} text-card-content`}>
              {formatToMinute(detail?.createTime)}
            </Text>
          </View>
        </View>
      </View>

      {/* tab内容区 */}
      <View className={`${styles['page__tab-content']}`}>
        <ScrollView
          key={activeIndex}
          style={{ height: Taro.getSystemInfoSync().windowHeight - pxTransformNumber(1200) }}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        >
          {detail?.id && <FollowUpRecord moduleCode={1200000} detailId={detail?.id} isContact />}
        </ScrollView>
      </View>

      {/* 操作栏 */}
      <ActionBar detail={detail} loadDetail={loadDetail} clientDetail={clientDetail} />
    </View>
  );
};

export default Page;
