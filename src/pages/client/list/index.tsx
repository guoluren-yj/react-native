import { mergeTheme } from '@/theme';
import { Button, Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import { useEffect, useState } from 'react';
import { RefreshControl, ScrollView } from 'react-native';
import { Provider, shallowEqual, useDispatch, useSelector } from 'react-redux';

import { iconSize } from '@/utils/const';
import { pxTransformNumber } from '@/utils/tools';
import { getData, resetData, setData } from '@/utils/transform';

import { IStore } from '@/store/index';
import { setShowModal } from '@/store/reducer/modal-popup';

import CardClient from '../components/card-client';
import ModalPopupSelect from '@/components/modal-popup-select';

import styles from './index.module.scss';

const mapStateToProps = ({ user }: IStore) => ({
  user: user
});

const Page: React.FC = () => {
  const [refreshing, setRefreshing] = useState(false);
  const { user } = useSelector(mapStateToProps, shallowEqual);
  const dispatch = useDispatch();

  const onRefresh = async () => {
    setRefreshing(true);

    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  useDidShow(() => {
    console.log('111', getData('selectValue')?.selectList);
    console.log('222', getData('selectValue')?.selectPageData);
  });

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
              //   // defaultValue: [
              //   //   { dataKey: '1', dataValue: '测试' },
              //   //   { dataKey: '5', dataValue: '测试' },
              //   //   { dataKey: '8', dataValue: '测试' }
              //   // ]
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

              // setData('selectPageData', {
              //   list: [
              //     { dataKey: '1', dataValue: '初步意见', disabled: true },
              //     { dataKey: '2', dataValue: '初步意见' },
              //     { dataKey: '3', dataValue: '初步意见' },
              //     { dataKey: '4', dataValue: '初步意见' },
              //     { dataKey: '5', dataValue: '初步意见' },
              //     { dataKey: '6', dataValue: '初步意见' },
              //     { dataKey: '7', dataValue: '初步意见' },
              //     { dataKey: '8', dataValue: '初步意见' },
              //     { dataKey: '9', dataValue: '初步意见' }
              //   ],
              //   // 展示顶部左侧取消按钮  --默认展示底部
              //   isHeaderCancel: false,
              //   mode: 'multiple',
              //   defaultSelectData: ['1'],
              //   // 顶部标题
              //   headerText: '测试',
              //   onSuccess: (data: any) => {
              //     console.log('确认数据了', data);
              //   }
              // });

              // dispatch(
              //   setShowModal({
              //     show: true
              //   })
              // );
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

      {/* 全局弹框选择 */}
      {/* {user.loading?.show && (
        <ModalPopupSelect
          list={[
            { dataKey: '1', dataValue: '初步意见', disabled: true },
            { dataKey: '2', dataValue: '初步意见' },
            { dataKey: '3', dataValue: '初步意见' },
            { dataKey: '4', dataValue: '初步意见' },
            { dataKey: '5', dataValue: '初步意见' },
            { dataKey: '6', dataValue: '初步意见' },
            { dataKey: '7', dataValue: '初步意见' },
            { dataKey: '8', dataValue: '初步意见' },
            { dataKey: '9', dataValue: '初步意见' }
          ]}
          onConfirm={(data) => {
            console.log(data, 11111111);
          }}
          onCancel={() => {}}
        />
      )} */}
    </View>
  );
};

export default Page;
