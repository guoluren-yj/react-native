import { Text, View } from '@tarojs/components';
import { pxTransform, useRouter } from '@tarojs/taro';
import Taro from '@tarojs/taro';
import { useEffect, useState } from 'react';

import { mergeTheme } from '@/theme';

import { getMsgDetail } from '@/services/information';

import styles from './index.module.scss';

type PageProps = {
  id: string;
};
const InformationDetail = () => {
  const pageRouter = useRouter<PageProps>();
  const { id } = pageRouter.params;

  const [detail, setDetail] = useState<any>();

  useEffect(() => {
    getDetail();
  }, []);

  const getDetail = async () => {
    try {
      Taro.showLoading({ title: '加载中...', mask: true });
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
              style={{ borderColor: mergeTheme.colorBrand6 }}
              onClick={goDetail}
            >
              <Text
                className={styles['information-detail__bottom-bt-title']}
                style={{ color: mergeTheme.colorBrand6 }}
              >{`去查看 >`}</Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
};
export default InformationDetail;
