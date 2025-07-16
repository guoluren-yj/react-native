import { mergeTheme } from '@/theme';
import { Button, Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import { useEffect, useState } from 'react';
import { RefreshControl, ScrollView } from 'react-native';

import { iconSize } from '@/utils/const';
import { pxTransformNumber } from '@/utils/tools';
import { getData, resetData, setData } from '@/utils/transform';

import CardClient from '../components/card-client';

import styles from './index.module.scss';

const Page: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useDidShow(() => {
    setTimeout(() => {
      setShowModal(true);
    }, 0);
  });

  const onRefresh = async () => {
    setRefreshing(true);

    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  return (
    <View className={styles['page']}>
      <View>
        <View className={styles['page__header']}>
          <View
            onClick={() => {
              // Taro.navigateTo({
              //   url: `/pages/client/search/index`
              // });

              // setData('selectPageData', {
              //   title: '选择客户',
              //   url: `/pages/client/search/index`,
              //   method: 'GET',
              //   params: { a: 'xxx' },
              //   searchKey: 'searchKey',
              //   mode: 'multiple',
              //   dataKey: 'aaa',
              //   dataValue: 'bbb',
              //   defaultValue: [
              //     { dataKey: '1', dataValue: '测试' },
              //     { dataKey: '5', dataValue: '测试' },
              //     { dataKey: '8', dataValue: '测试' }
              //   ]
              // });
              // Taro.navigateTo({
              //   url: `/pages/common/select-page/index`
              // });

              // setData('selectPageData', {
              //   title: '选择联系人',
              //   url: `/pages/client/search/index`,
              //   method: 'GET',
              //   params: { a: 'xxx' },
              //   searchKey: 'searchKey',
              //   mode: 'multiple',
              //   dataKey: 'aaa',
              //   dataValue: 'bbb',
              //   defaultValue: [
              //     { dataKey: '1', dataValue: '测试' },
              //     { dataKey: '5', dataValue: '测试' },
              //     { dataKey: '8', dataValue: '测试' }
              //   ]
              // });
              // Taro.navigateTo({
              //   url: `/pages/common/select-personnel/index`
              // });

              setData('selectPageData', {
                title: '选择联系人',
                url: `/pages/client/search/index`,
                method: 'GET',
                params: { a: 'xxx' },
                searchKey: 'searchKey',
                mode: 'multiple',
                dataKey: 'aaa',
                dataValue: 'bbb',
                defaultValue: [
                  { dataKey: '1', dataValue: '测试' },
                  { dataKey: '5', dataValue: '测试' },
                  { dataKey: '8', dataValue: '测试' }
                ]
              });
              Taro.navigateTo({
                url: `/pages/common/client-identity/index`
              });
            }}
          >
            <Icon name='search' color={mergeTheme.color_icon_base} size={iconSize} />
          </View>
          <View className={styles['page__header-title']}>客户</View>
          <View
            className='flex flex-row'
            onClick={() => {
              Taro.navigateTo({ url: '/pages/client/list-filter/index' });
            }}
          >
            <Text className='text-line-1 fs-28 mr-10'>筛选</Text>
            <Icon name='filter' color={mergeTheme.color_icon_base} />
          </View>
        </View>

        <View className={styles['page__total']}>
          <View>共3923条</View>
          <View className='flex flex-row items-center'>
            <Icon name='plus-circle' color={mergeTheme.color_icon_base} size={18} />
            <View className='text-line-2 fs-28 ml-10'>客户</View>
          </View>
        </View>
      </View>

      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        style={{ backgroundColor: '#fff', height: Taro.getSystemInfoSync().windowHeight - pxTransformNumber(300) }}
      >
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]?.map((item, idx: number) => {
          return <CardClient key={idx} />;
        })}
      </ScrollView>
    </View>
  );
};

export default Page;
