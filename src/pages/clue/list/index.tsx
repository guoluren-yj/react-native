import { Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useState } from 'react';
import { RefreshControl, ScrollView } from 'react-native';

import useWindowInfo from '@/utils/hooks/use-window-info';
import { pxTransformNumber } from '@/utils/tools';

import ListItem from './components/list-item';

import styles from './index.module.scss';

const Page: React.FC = () => {
  const { statusBarHeight } = useWindowInfo();

  const onRefresh = async () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };
  const [refreshing, setRefreshing] = useState(false);
  const [list, setList] = useState([{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5 }, { id: 6 }, { id: 7 }]);

  return (
    <View className={styles['page']} style={{ paddingTop: statusBarHeight }}>
      <View className={styles['page__header']}>
        <View
          className='h-full flex flex-row items-center'
          onClick={() => {
            Taro.navigateTo({
              url: `/pages/client/search/index`
            });
          }}
        >
          <Icon name='search' />
        </View>
        <View className={styles['page__header-title']}>线索管理</View>
        <View
          className='h-full flex flex-row items-center'
          onClick={() => {
            Taro.navigateTo({ url: '/pages/clue/list-filter/index' });
          }}
        >
          <Text className='text-btn'>筛选</Text>
          <Icon name='filter' />
        </View>
      </View>

      <View className={styles['page__total']}>
        <View className='text-btn'>共3923条</View>
        <View
          className='flex flex-row items-center'
          onClick={() => {
            Taro.navigateTo({ url: '/pages/clue/add/index' });
          }}
        >
          <Icon className='text-link' style={{ fontSize: pxTransformNumber(32) }} name='plus-circle' />
          <Text className='text-link ml-8'>线索</Text>
        </View>
      </View>

      <ScrollView refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
        {list?.map((row) => {
          return <ListItem key={row.id} row={row}></ListItem>;
        })}
      </ScrollView>
    </View>
  );
};

export default Page;
