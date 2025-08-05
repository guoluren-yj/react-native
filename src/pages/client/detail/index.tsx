import { Icon, WingBlank } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useDidShow, useRouter } from '@tarojs/taro';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { RefreshControl, ScrollView } from 'react-native';
import LinearGradientStyle from 'react-native-linear-gradient';
import { useSelector } from 'react-redux';

import { PKS_CLIENT_STATUS } from '@/constants/dictionaries';
import type { RootState } from '@/store';
import { mergeTheme } from '@/theme/index';
import { iconSize } from '@/utils/const';
import { formatToDate } from '@/utils/date-util';
import { getSplitStr, getTextByDict, pxTransformNumber } from '@/utils/tools';

import { queryTenantCustomerBase } from '@/services/client';

import ActionBar from './components/actionBar';
import ApplicationMessage from './components/applicationMessage';
import Contact from './components/contact';
import Contract from './components/contract';
import Finance from './components/finance';
import FollowUpRecord from './components/followUpRecord';
import Materials from './components/materials';
import MissionLog from './components/mission-log';
import TouchableOpacityIcon from '@/components/TouchableOpacityIcon';
import StatusBar from '@/components/status-bar';
import Tabs from '@/components/tabs';

import styles from './index.module.scss';

const cardItemStyle = {
  minWidth: pxTransformNumber(160),
  maxWidth: pxTransformNumber(200),
  marginRight: pxTransformNumber(22)
};
const cardTextStyle = {
  maxWidth: pxTransformNumber(500),
  marginRight: pxTransformNumber(22)
};

type PageProps = {
  detailId: string;
};

const Page: React.FC<PageProps> = () => {
  const { t } = useTranslation(['client', 'common']);
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const pageRouter = useRouter<PageProps>();
  const { detailId } = pageRouter.params;
  const [activeIndex, setActiveIndex] = useState<string | undefined>('1');
  const [refreshing, setRefreshing] = useState(false);
  const [detail, setDetail] = useState<API.Client.QueryDetailRow | null>(null);

  const tabs = [
    { title: t('client.clientDetail.followUpRecordTitle'), index: '1' },
    { title: t('client.clientDetail.materialsTitle'), index: '2' },
    { title: t('client.clientDetail.missionLogTitle'), index: '3' },
    { title: t('client.clientDetail.contactTitle'), index: '5' },
    { title: t('client.clientDetail.financeTitle'), index: '6' },
    { title: t('client.clientDetail.contractTitle'), index: '7' },
    { title: t('client.clientDetail.applicationMessageTitle'), index: '4' }
  ];

  /** 加载详情 */
  const loadDetail = async () => {
    try {
      if (!detailId) {
        return;
      }
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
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

  const onRefresh = async () => {
    setRefreshing(true);
    loadDetail();
  };

  useDidShow(() => {
    loadDetail();
  });

  return (
    <View className={`${styles['page']} page-container flex flex-col`} style={{ paddingBottom: pxTransformNumber(80) }}>
      {/* 顶部信号区颜色 */}
      <StatusBar backgroundColor={mergeTheme.brand_primary} />

      <LinearGradientStyle colors={[mergeTheme.brand_primary, 'transparent']} locations={[0, 1]}>
        {/* 导航栏 */}
        <View className='page-header bg-transparent'>
          <TouchableOpacityIcon
            onPress={() => {
              Taro.navigateBack({
                delta: 1
              });
            }}
            padding={10}
          >
            <View className='page-header-side'>
              <Icon name='left' color={mergeTheme.colorGray2} size={iconSize} />
            </View>
          </TouchableOpacityIcon>
          <View className='page-header-title text-white'>{getSplitStr(detail?.companyName, 12)}</View>
          <View className='page-header-side'></View>
        </View>

        {/* 客户信息卡片 */}
        <View className={`${styles['page__info-card']} mb-20`}>
          <View className={`${styles['page__info-card-row']} flex flex-row`}>
            <Text className='text-card-title' style={cardItemStyle}>
              {t('client.clientDetail.customerStage')}
            </Text>
            <Text className={`${styles['page__info-card-content']} text-card-content`} style={cardTextStyle}>
              {detail?.stage != null ? getTextByDict(fullDict['crm.customer.stage'], `${detail?.stage}`) || '-' : '-'}
            </Text>
          </View>
          <View className={`${styles['page__info-card-row']} flex flex-row`}>
            <Text className='text-card-title' style={cardItemStyle}>
              {t('client.clientDetail.customerType')}
            </Text>
            <Text className={`${styles['page__info-card-content']} text-card-content`} style={cardTextStyle}>
              {detail?.companyType != null
                ? getTextByDict(fullDict['crm.customer.type'], `${detail?.companyType}`) || '-'
                : '-'}
            </Text>
          </View>
          <View className={`${styles['page__info-card-row']} flex flex-row`}>
            <Text className='text-card-title' style={cardItemStyle}>
              {t('client.clientDetail.customerIdentity')}
            </Text>
            <Text className={`${styles['page__info-card-content']} text-card-content`} style={cardTextStyle}>
              {detail?.identityNames}
            </Text>
          </View>
          <View className={`${styles['page__info-card-row']} flex flex-row`}>
            <Text className='text-card-title' style={cardItemStyle}>
              {t('client.clientDetail.customerStatus')}
            </Text>
            <Text className={`${styles['page__info-card-content']} text-card-content`} style={cardTextStyle}>
              {getTextByDict(PKS_CLIENT_STATUS, `${detail?.status}`)}
            </Text>
          </View>
          <View className={`${styles['page__info-card-row']} flex flex-row`}>
            <Text className='text-card-title' style={cardItemStyle}>
              {t('client.clientDetail.customerBelong')}
            </Text>
            <Text className={`${styles['page__info-card-content']} text-card-content`} style={cardTextStyle}>
              {detail?.principalIdValue || '-'} {detail?.releaseDate && `(${formatToDate(detail?.releaseDate) || '-'})`}
            </Text>
          </View>
          <View className={`${styles['page__info-card-row']} flex flex-row`}>
            <Text className='text-card-title' style={cardItemStyle}>
              {t('client.clientDetail.customerCollaborate')}
            </Text>
            <Text className={`${styles['page__info-card-content']} text-card-content`} style={cardTextStyle}>
              {detail?.collaboratePersons || '-'}
            </Text>
          </View>
        </View>
      </LinearGradientStyle>

      {/* tab */}
      <Tabs
        tabs={tabs}
        selectedTab={activeIndex}
        setSelectedTab={(index: any) => {
          setActiveIndex(index);
        }}
        scrollEnabled
      />

      {/* tab内容区 */}
      <View className='flex-1'>
        <ScrollView key={activeIndex} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
          <WingBlank size='lg' style={{ marginTop: pxTransformNumber(20), paddingBottom: pxTransformNumber(150) }}>
            {/* 跟进记录 */}
            {activeIndex === '1' && <FollowUpRecord moduleCode={1200000} detailId={detail?.id} />}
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
      </View>

      {/* 操作栏 */}
      <ActionBar detail={detail} loadDetail={loadDetail} />
    </View>
  );
};

export default Page;
