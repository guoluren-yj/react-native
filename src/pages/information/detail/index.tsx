import { mergeTheme } from '@/theme';
import { Text, View } from '@tarojs/components';

import styles from './index.module.scss';

const InformationDetail = () => {
  return (
    <View className={`page-container ${styles['information-detail']}`}>
      <Text className='text-title'>通知标题，标题可直铺最好不超过2行</Text>
      <Text className=' text-subtitle mt-20 leading-36'>
        是夸德拉多招聘，通知对象类型推送人招聘，通知对象类型推送人招聘，通知对象类型推送人大家都开始看招聘，通知对象类型推送人招聘，通知对象类型推送人不要超过此行…是卡斯蒂略多了招聘，通知对象类型推送人招聘，通知对象类型推送人招聘，通知对象类型推送人skills招聘人数看看书招聘，通知对象类型推送人不要超过此行。
      </Text>
      <View className='flex flex-row items-center justify-between mt-20'>
        <Text className=' text-placeholder'>2023-08-01</Text>
        <View className={styles['information-detail__bottom-bt']} style={{ borderColor: mergeTheme.colorBrand6 }}>
          <Text
            className={styles['information-detail__bottom-bt-title']}
            style={{ color: mergeTheme.colorBrand6 }}
          >{`取查看 >`}</Text>
        </View>
      </View>
    </View>
  );
};
export default InformationDetail;
