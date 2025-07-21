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

import { RootState } from '@/store/index';

import CardClient from '../components/card-client';
import ModalPopupOrganizationTreeSelect from '@/components/modal-popup-organization-tree-select';
import ModalPopupSelect from '@/components/modal-popup-select';

import styles from './index.module.scss';

const mapStateToProps = ({ user }: RootState) => ({
  user: user
});

const Page: React.FC = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [showModal, setShowModal] = useState(false);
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

              setData('selectPageData', {
                title: '选择联系人',
                url: `/employee/pages`,
                method: 'GET',
                params: { pageIndex: 1, pageSize: 100 },
                searchKey: 'searchKey',
                mode: 'multiple',
                dataKey: 'aaa',
                dataValue: 'bbb'
                // defaultValue: [
                //   { dataKey: '1', dataValue: '测试' },
                //   { dataKey: '5', dataValue: '测试' },
                //   { dataKey: '8', dataValue: '测试' }
                // ]
              });
              Taro.navigateTo({
                url: `/pages/common/select-personnel/index`
              });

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
              //   url: `/pages/common/client-identity/index`
              // });

              // setShowModal(true);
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
          <View
            className='flex flex-row items-center'
            onClick={() => {
              Taro.navigateTo({ url: '/pages/client/add/index' });
            }}
          >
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
      {/* {showModal && (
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
            { dataKey: '9', dataValue: '初步意见11' },
            { dataKey: '10', dataValue: '初步意见11' },
            { dataKey: '11', dataValue: '初步意见11' },
            { dataKey: '12', dataValue: '初步意见11' },
            { dataKey: '13', dataValue: '初步意见11' },
            { dataKey: '14', dataValue: '初步意见11' },
            { dataKey: '15', dataValue: '初步意见11' }
          ]}
          mode='multiple'
          onConfirm={(data) => {
            console.log(data, 11111111);
            setShowModal(false);
          }}
          onCancel={() => {
            setShowModal(false);
          }}
        />
      )} */}

      {showModal && (
        <ModalPopupOrganizationTreeSelect
          defaultSelectData={['2']}
          mode='multiple'
          onConfirm={(data) => {
            console.log(data, 11111111);
            setShowModal(false);
          }}
          onCancel={() => {
            setShowModal(false);
          }}
        />
      )}
    </View>
  );
};

export default Page;
