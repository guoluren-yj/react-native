import { Button, Icon, Input } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';

import useWindowInfo from '@/utils/hooks/use-window-info';

import styles from './index.module.scss';

const Page: React.FC = () => {
  const { statusBarHeight } = useWindowInfo();

  return (
    <View
      className={styles['page']}
      style={{ paddingTop: statusBarHeight }}
      onClick={() => {
        Taro.navigateTo({
          url: `/pages/client/search/index`
        });
      }}
    >
      <View className={styles['page__header']}>
        <Icon name='search' />
        <View className={styles['page__header-title']}>线索管理</View>
        <View
          className='flex flex-row'
          onClick={() => {
            Taro.navigateTo({ url: '/pages/clue/list-filter/index' });
          }}
        >
          筛选
          <Icon name='filter' />
        </View>
      </View>

      <View className={styles['page__total']}>
        <View>共3923条</View>
        <View
          className='flex flex-row'
          onClick={() => {
            Taro.navigateTo({ url: '/pages/clue/add/index' });
          }}
        >
          <Icon name='plus-circle' />
          线索
        </View>
      </View>

      <View className='flex flex-col bg-white'>
        <View className={styles['page__list-item']}>
          <View className='flex flex-row justify-between mb-10'>
            <View className='text-title'>上海术语科技有限公司</View>
            <View className='text-content'>初步意向</View>
          </View>
          <View className='text-content mb-10'>联系人姓名：李晓红</View>
          <View className='flex flex-row justify-between mb-20'>
            <View className='text-content'>手机号码：18666323369</View>
            <View className='text-content'>归属：张思德</View>
          </View>
          <View className='flex flex-row justify-between align-center'>
            <Button
              styles={{
                ghostRawText: {
                  fontSize: 14,
                  color: '#333'
                },
                ghostRaw: {
                  borderColor: '#fff'
                }
              }}
              type='ghost'
            >
              <View className='flex flex-row align-center'>
                <Icon className='mr-10' name='plus-circle' />
                跟进
              </View>
            </Button>
            <Button
              styles={{
                ghostRawText: {
                  fontSize: 14,
                  color: '#333'
                },
                ghostRaw: {
                  borderColor: '#fff'
                }
              }}
              type='ghost'
            >
              <View className='flex flex-row align-center'>
                <Icon className='mr-10' name='plus-circle' />
                任务
              </View>
            </Button>
            <Button
              styles={{
                ghostRawText: {
                  fontSize: 14,
                  color: '#333'
                },
                ghostRaw: {
                  borderColor: '#fff'
                }
              }}
              type='ghost'
            >
              <View className='flex flex-row align-center'>
                <Icon className='mr-10' name='plus-circle' />
                电话
              </View>
            </Button>
          </View>
        </View>
      </View>
    </View>
  );
};

export default Page;
