import { Icon } from '@ant-design/react-native';
import { View } from '@tarojs/components';
import Taro from '@tarojs/taro';

import styles from './index.module.scss';

const Page: React.FC = () => {
  return (
    <View
      className={styles['page']}
      onClick={() => {
        Taro.navigateTo({
          url: `/pages/clue/detail/index`
        });
      }}
    >
      <View className={styles['page__header']}>
        <Icon name='search' />
        <View className={styles['page__header-title']}>线索管理</View>
        <View>筛选</View>
      </View>

      <View style={{ width: 100, height: 50 }} className='bg-white flex justify-center items-center'>
        <View style={{ width: 40, height: 40 }} className='shadow bg-gray text-center'>
          测试
        </View>
      </View>
    </View>
  );
};

export default Page;
