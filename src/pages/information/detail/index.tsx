import { Text, View } from '@tarojs/components';
import Taro, { pxTransform, useRouter } from '@tarojs/taro';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { mergeTheme } from '@/theme';

import { getMsgDetail } from '@/services/information';

import styles from './index.module.scss';

type PageProps = {
  id: string;
};
const InformationDetail = () => {
  const { t } = useTranslation(['information', 'common']);
  const ThemeColor = mergeTheme.brand_primary;

  const pageRouter = useRouter<PageProps>();
  const { id } = pageRouter.params;

  const [detail, setDetail] = useState<any>();

  useEffect(() => {
    Taro.setNavigationBarTitle({
      title: t('information.detail')
    });
    getDetail();
  }, []);

  const getDetail = async () => {
    try {
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
      const res = await getMsgDetail({ id });
      if (res.result === 0) {
        setDetail(res.data);
      }
    } catch (error) {
    } finally {
      Taro.hideLoading();
    }
  };

  const goDetail = () => {
    const extraData = JSON.parse(detail?.extraData);
    let url = '';
    if (extraData.tenantLeadsId) {
      url = `/pages/clue/manage/detail/index?detailId=${extraData.tenantLeadsId}`;
    }
    if (extraData.tenantCustomerId) {
      url = `/pages/client/detail/index?detailId=${extraData.tenantCustomerId}`;
    }
    if (extraData.leadsTaskId) {
      url = `/pages/common/mission-log-detail/index?bizType=1&id=${extraData.leadsTaskId}`;
    }
    if (extraData.customerTaskId) {
      url = `/pages/common/mission-log-detail/index?bizType=2&id=${extraData.customerTaskId}`;
    }
    Taro.navigateTo({
      url
    });
  };

  return (
    <View className={`page-container line-top ${styles['information-detail']}`}>
      <View className='bg-white p-32 '>
        <Text className='text-title'>{detail?.title}</Text>
        <Text className=' text-subtitle mt-20' style={{ lineHeight: pxTransform(50) }}>
          {detail?.messageContent}
        </Text>
        <View className='flex flex-row items-center justify-between mt-20'>
          <Text className=' text-placeholder'>{detail?.createTime}</Text>
          {detail?.extraData && (
            <View
              className={styles['information-detail__bottom-bt']}
              style={{ borderColor: ThemeColor }}
              onClick={goDetail}
            >
              <Text
                className={styles['information-detail__bottom-bt-title']}
                style={{ color: ThemeColor }}
              >{`${t('information.goLook')} >`}</Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
};
export default InformationDetail;
