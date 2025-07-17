import { List, ListView, SwipeAction } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { pxTransform } from '@tarojs/taro';
import { useEffect, useState } from 'react';

import useWindowInfo from '@/utils/hooks/use-window-info';

import TabView from './components/tab';

import styles from './index.module.scss';

const Information = () => {
  const { statusBarHeight } = useWindowInfo();

  useEffect(() => {
    setTimeout(() => {
      Taro.setTabBarBadge({
        index: 3,
        text: '99+'
      });
    }, 3000);
  }, []);

  const right = [
    {
      text: '删除',
      onPress: () => console.log('delete'),
      backgroundColor: 'red',
      color: 'white'
    }
  ];

  const sleep = (time: any) => new Promise((resolve) => setTimeout(() => resolve(''), time));

  const onFetch = async (page = 1, startFetch: (arg0: string[], arg1: number) => void, abortFetch: () => void) => {
    try {
      //This is required to determinate whether the first loading list is all loaded.
      let pageLimit = 30;

      const skip = (page - 1) * pageLimit;

      //Generate dummy data
      let rowData = Array.from({ length: pageLimit }, (_, index) => `item -> ${index + skip}`);

      //Simulate the end of the list if there is no more data returned from the server
      if (page === 3) {
        rowData = [];
      }

      //Simulate the network loading in ES7 syntax (async/await)
      await sleep(2000);
      startFetch(rowData, pageLimit);
    } catch (err) {
      abortFetch(); //manually stop the refresh or pagination if it encounters network error
    }
  };

  const renderItem = () => {
    return (
      <SwipeAction right={right} closeOnAction closeOnTouchOutside>
        <View
          className={`flex flex-col line-bottom ${styles['information-page__item']}`}
          onClick={() => {
            Taro.navigateTo({
              url: '/pages/information/detail/index'
            });
          }}
        >
          <View className='flex flex-row items-center justify-between'>
            <Text className=' text-title'>通知标题</Text>
            <Text className=' text-placeholder'>7月28日 14:30:45</Text>
          </View>
          <View className='flex flex-row items-center justify-between  mt-20'>
            <Text className='text-subtitle mr-24' numberOfLines={1}>
              通知标题通知标题通知标题通知标题通知标题通知标题通知标题通知标题通知标题通知标题通知标题
            </Text>
            <View className={styles['information-page__item__red']} />
          </View>
        </View>
      </SwipeAction>
    );
  };

  return (
    <View className='page-container '>
      <TabView />
      <View className='flex flex-col' style={{ paddingBottom: pxTransform(300) }}>
        <ListView
          onFetch={onFetch}
          keyExtractor={(item: any, index: any) => `${index}`}
          renderItem={renderItem}
          numColumns={1}
        />
      </View>
    </View>
  );
};

export default Information;
