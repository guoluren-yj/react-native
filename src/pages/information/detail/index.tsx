import { Text, View } from '@tarojs/components';
import { useRouter } from '@tarojs/taro';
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

  return (
    <View className={`page-container ${styles['information-detail']}`}>
      <Text className='text-title'>{detail?.title}</Text>
      <Text className=' text-subtitle mt-20 leading-36'>{detail?.messageContent}</Text>
      <View className='flex flex-row items-center justify-between mt-20'>
        <Text className=' text-placeholder'>{detail?.createTime}</Text>
        <View className={styles['information-detail__bottom-bt']} style={{ borderColor: mergeTheme.colorBrand6 }}>
          <Text
            className={styles['information-detail__bottom-bt-title']}
            style={{ color: mergeTheme.colorBrand6 }}
          >{`去查看 >`}</Text>
        </View>
      </View>
    </View>
  );
};
export default InformationDetail;
