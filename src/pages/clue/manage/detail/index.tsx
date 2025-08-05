import { Icon, WingBlank } from '@ant-design/react-native';
import { Image, Text, View } from '@tarojs/components';
import Taro, { useDidShow, useLoad, useRouter } from '@tarojs/taro';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { RefreshControl, ScrollView } from 'react-native';
import LinearGradientStyle from 'react-native-linear-gradient';
import { useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { mergeTheme } from '@/theme/index';
import { iconSize } from '@/utils/const';
import { getTextByDict, pxTransformNumber } from '@/utils/tools';
import { getData, resetData, setData } from '@/utils/transform';

import { queryDetail } from '@/services/clue';

import ActionBar from './components/action-bar';
import FollowUpRecord from './components/follow-up-record';
import Materials from './components/materials';
import MissionLog from './components/mission-log';
import TouchableOpacityIcon from '@/components/TouchableOpacityIcon';
import StatusBar from '@/components/status-bar';
import Tabs from '@/components/tabs';

import styles from './index.module.scss';

type PageProps = {
  detailId: string;
};

const cardItemStyle = {
  width: pxTransformNumber(160),
  marginRight: pxTransformNumber(22)
};

const Page: React.FC = () => {
  const { t } = useTranslation(['clue', 'common']);
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);

  const pageRouter = useRouter<PageProps>();
  const { detailId } = pageRouter.params;

  const [activeIndex, setActiveIndex] = useState('1');
  const [refreshing, setRefreshing] = useState(false);
  const [detail, setDetail] = useState<API.Clue.QueryDetailRow | null>(null);
  const tabs = [
    { title: t('manage.detail.tab.follow'), index: '1' },
    { title: t('manage.detail.tab.detail'), index: '2' },
    { title: t('manage.detail.tab.task'), index: '3' }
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
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
      const res = await queryDetail({ id: detailId });
      setDetail(res?.data?.extra ?? null);
    } catch (error: any) {
      if (error?.errorCode === 'CRM_LEAD_INFO_NOT_FOUND') {
        setTimeout(() => {
          Taro.navigateBack();
        }, 1500);
      }
      console.info(error);
    } finally {
      Taro.hideLoading();
      setRefreshing(false);
    }
  };

  return (
    <View className={`${styles['page']} page-container`}>
      {/* 顶部信号区颜色 */}
      <StatusBar backgroundColor={mergeTheme.brand_primary} />

      <LinearGradientStyle colors={[mergeTheme.brand_primary, 'transparent']} locations={[0, 1]}>
        {/* 导航栏 */}
        <View className='page-header bg-transparent'>
          <View
            className='page-header-side'
            onClick={() => {
              Taro.navigateBack();
            }}
          >
            <Icon name='left' color={mergeTheme.colorGray2} size={iconSize} />
          </View>
          <Text className='page-header-title text-white' numberOfLines={1}>
            {detail?.companyName ?? ''}
          </Text>
          <View className='page-header-side'></View>
        </View>

        {/* 客户信息卡片 */}
        <View className={`${styles['page__info-card']} mb-20`}>
          <View className={`${styles['page__info-card-row']}`}>
            <Text className='text-card-title' style={cardItemStyle}>
              {t('manage.detail.baseInfo.status')}
            </Text>
            <Text className='text-card-content'>
              {detail?.status != null ? getTextByDict(fullDict['crm.leads.status'], `${detail?.status}`) : '-'}
            </Text>
          </View>

          <View className={`${styles['page__info-card-row']}`}>
            <Text className='text-card-title' style={cardItemStyle}>
              {t('manage.detail.baseInfo.name')}
            </Text>
            <Text className='text-card-content'>{detail?.name ?? '-'}</Text>
          </View>

          <View className={`${styles['page__info-card-row']}`}>
            <Text className='text-card-title' style={cardItemStyle}>
              {t('manage.detail.baseInfo.phone')}
            </Text>
            <Text className='text-card-content'>{detail?.phone ?? '-'}</Text>
          </View>

          <View className={`${styles['page__info-card-row']}`}>
            <Text className='text-card-title' style={cardItemStyle}>
              {t('manage.detail.baseInfo.roleType')}
            </Text>
            <Text className='text-card-content'>
              {detail?.roleType != null ? getTextByDict(fullDict['crm.roleType'], `${detail?.roleType}`) : '-'}
            </Text>
          </View>

          <View className={`${styles['page__info-card-row']}`}>
            <Text className='text-card-title' style={cardItemStyle}>
              {t('manage.detail.baseInfo.followUpName')}
            </Text>
            <Text className='text-card-content'>{detail?.followUpName ?? '-'}</Text>
          </View>

          {detail?.isTransformCustomer === 1 && (
            <View className={`${styles['page__info-card-status']}`}>
              {t('manage.detail.baseInfo.isTransformCustomer')}
            </View>
          )}

          {detail?.isTransform === 1 && (
            <View className={`${styles['page__info-card-btn']} text-card-content`}>
              <TouchableOpacityIcon
                onPress={() => {
                  Taro.navigateTo({
                    url: `/pages/clue/share-detail/index?leadsId=${detailId}&tenantCustomerId=${detail.tenantCustomerId ?? ''}&fromTenantId=${detail.fromTenantId ?? ''}`
                  });
                }}
              >
                <Text>
                  {t('manage.detail.baseInfo.isTransform')} {'>'}
                </Text>
              </TouchableOpacityIcon>
            </View>
          )}
        </View>
      </LinearGradientStyle>

      {/* tab */}
      <Tabs
        tabs={tabs}
        selectedTab={activeIndex}
        setSelectedTab={(index: any) => {
          setActiveIndex(index);
        }}
        scrollEnabled={false}
      />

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
