import { Button, Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';

import styles from './index.module.scss';

export default (props: { search?: Boolean }) => {
  return (
    <View className='flex flex-col'>
      <View
        className={`${styles['page__list-item']} rounded-16`}
        style={{
          borderBottomWidth: 1,
          borderColor: '#e8e8e8'
        }}
      >
        <View className='flex flex-row justify-between mb-10'>
          <View className='flex flex-row items-center'>
            <Text className='font-bold fs-32 text-title'>赵小刚</Text>
            <View className='ml-10'>到访</View>
          </View>
          <View className='flex flex-row items-center'>
            <Text>联系人：</Text>
            <Text>杨景</Text>
          </View>
        </View>
        <View className='flex flex-row justify-between mb-10'>
          <View className='flex flex-row justify-between mb-10'>
            <Text className='text-subtitle'>
              客户对产品意向很高，但是希望价格能有优惠，有折扣或优惠套餐等客户对产品意向很高，但是希望价格能有优惠，有折扣或优惠套餐等客户对产品意向很高，但是希望价格能有优惠，有折扣或优惠套餐等
            </Text>
          </View>
        </View>
        <View className='flex flex-row justify-between mb-10'>
          <View className='flex flex-row justify-between mb-10'>
            <Text>2023.12.12 12:12:12</Text>
          </View>
        </View>
      </View>
    </View>
  );
};
