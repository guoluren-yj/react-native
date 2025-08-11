import { Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useDidShow, useRouter } from '@tarojs/taro';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { RefreshControl, ScrollView, StatusBar } from 'react-native';
import LinearGradientStyle from 'react-native-linear-gradient';
import { useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { mergeTheme } from '@/theme/index';
import { iconSize } from '@/utils/const';
import { formatToMinute } from '@/utils/date-util';
import useWindowInfo from '@/utils/hooks/use-window-info';
import { blockToSchema, extJsonToObject, formatValueToSchema, mergeSchema } from '@/utils/schema';
import { getTextByDict, pxTransformNumber } from '@/utils/tools';

import { queryCustomerContactDetail } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import FollowUpRecord from '../../components/followUpRecord';

import ActionBar from './actionBar';

import styles from './index.module.scss';

const cardItemStyle = {
  minWidth: pxTransformNumber(120),
  marginRight: pxTransformNumber(22)
};

type PageProps = {
  id: string;
  clientId: any;
};

/** 联系人区块 */
const CREATE_BLOCK = '1203000';

const mergeSchemaConfig: any = [
  {
    blockCode: 1203000,
    filterFeild: ['1203000,name', '1203000,role_type', '1203000,phone', '1203000,email'],
    unshiftFeild: [],
    editFeild: [],
    pushFeild: []
  }
];

const Page: React.FC<PageProps> = () => {
  const { statusBarHeight } = useWindowInfo();
  const { t } = useTranslation(['client', 'common']);

  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const pageRouter = useRouter<PageProps>();
  const { id, clientId } = pageRouter.params;
  const [activeIndex, setActiveIndex] = useState<string | undefined>('1');
  const [refreshing, setRefreshing] = useState(false);
  const [detail, setDetail] = useState<any>(null);
  const [schema, setSchema] = useState<any[]>([]); // 页面配置信息

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({
        moduleCode: 1200000,
        blockCode: CREATE_BLOCK,
        isEditor: 1,
        isEnableBlock: 1,
        isEnable: 1
      });
      const newSchema: API.Common.SchemaConfig[] =
        mergeSchema(blockToSchema(res.data.records, 'form'), mergeSchemaConfig) ?? [];

      loadDetail(newSchema);
      setSchema(newSchema);
    } catch (error) {
      console.info(error);
    }
  };

  /** 加载详情 */
  const loadDetail = async (schemaConfig?: any) => {
    try {
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
      const res: any = await queryCustomerContactDetail({ id: id });

      const newValue = formatValueToSchema(
        schemaConfig || schema,
        {
          '1203000': { ...res.data, ...extJsonToObject(res.data?.extJson) }
        },
        fullDict
      );
      console.info(newValue);
      setDetail({ ...(res.data || {}), ...newValue });
    } catch (error) {
      console.info(error);
    } finally {
      Taro.hideLoading();
      setRefreshing(false);
    }
  };

  useDidShow(() => {
    loadDetail(schema);
    getSchemaConfig();
  });

  const onRefresh = async () => {
    setRefreshing(true);
    loadDetail(schema);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  return (
    <View
      className={`${styles['page']} page-container flex flex-col`}
      style={{ paddingTop: statusBarHeight, paddingBottom: pxTransformNumber(80) }}
    >
      {/* 顶部信号区颜色 */}
      <StatusBar
        backgroundColor={mergeTheme.brand_primary} // 背景色
      />
      <View>
        <LinearGradientStyle colors={[mergeTheme.brand_primary, 'transparent']} locations={[0, 1]}>
          <View className={styles['page__header']}>
            <View
              className='page-header-side'
              onClick={() => {
                Taro.navigateBack({
                  delta: 1
                });
              }}
            >
              <Icon name='left' color={mergeTheme.colorGray2} size={iconSize} />
            </View>
            <View className={`${styles['page__header-title']}`}>{detail?.name}</View>

            <View className='page-header-side'></View>
          </View>

          {/* 信息卡片 */}
          <View className={`${styles['page__info-card']}`}>
            <View className={`${styles['page__info-card-row']} flex flex-row`}>
              <Text className='text-card-title' style={cardItemStyle}>
                {t('client.clientDetail.contact.role')}
              </Text>
              <Text className={`${styles['page__info-card-content']} text-card-content`}>
                {getTextByDict(fullDict['crm.roleType'], `${detail?.roleType}`) || '-'}
              </Text>
            </View>
            <View className={`${styles['page__info-card-row']} flex flex-row`}>
              <Text className='text-card-title' style={cardItemStyle}>
                {t('client.clientDetail.contact.mobilePhone')}
              </Text>
              <Text className={`${styles['page__info-card-content']} text-card-content`}>{detail?.phone}</Text>
            </View>
            <View className={`${styles['page__info-card-row']} flex flex-row`}>
              <Text className='text-card-title' style={cardItemStyle}>
                {t('client.clientDetail.contact.email')}
              </Text>
              <Text className={`${styles['page__info-card-content']} text-card-content`}>{detail?.email || '-'}</Text>
            </View>
            <View className={`${styles['page__info-card-row']} flex flex-row`}>
              <Text className='text-card-title' style={cardItemStyle}>
                {t('client.clientDetail.contact.createDate')}
              </Text>
              <Text className={`${styles['page__info-card-content']} text-card-content`}>
                {formatToMinute(detail?.createTime)}
              </Text>
            </View>
            {schema[0]?.properties?.map((item: any) => {
              return (
                <View key={item.name} className={`${styles['page__info-card-row']} flex flex-row`}>
                  <Text className='text-card-title' style={cardItemStyle}>
                    {item.title}
                  </Text>
                  <Text className={`${styles['page__info-card-content']} text-card-content`}>
                    {Array.isArray(detail?.[item.name])
                      ? detail?.[item.name]?.map((val: any) => val?.dataValue)?.join(',') || '-'
                      : detail?.[item.name] || '-'}
                  </Text>
                </View>
              );
            })}
          </View>
        </LinearGradientStyle>
      </View>

      {/* tab内容区 */}
      <View className={`${styles['page__tab-content']} mt-20 flex-1`}>
        <ScrollView
          key={activeIndex}
          // style={{ height: Taro.getSystemInfoSync().windowHeight - pxTransformNumber(1000) }}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        >
          {detail?.id && <FollowUpRecord moduleCode={1200000} detailId={detail?.id} isContact />}
        </ScrollView>
      </View>

      {/* 操作栏 */}
      <ActionBar detail={detail} loadDetail={loadDetail} clientId={clientId} />
    </View>
  );
};

export default Page;
