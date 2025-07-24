import type { RootState } from '@/store';
import { mergeTheme } from '@/theme';
import { Button, Icon, Input } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad } from '@tarojs/taro';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { iconSize } from '@/utils/const';
import useWindowInfo from '@/utils/hooks/use-window-info';
import { get, post } from '@/utils/http';
import { pxTransformNumber } from '@/utils/tools';
import { SelectPageDataType, getData, resetData, setData } from '@/utils/transform';

import { queryCurrentTenantIdentity } from '@/services/client';

import CheckboxTag from '@/components/checkbox-tag';
import FooterBtn from '@/components/footer-btn';

import styles from './index.module.scss';

type listType = {
  dataKey: string;
  dataValue: string;
  [key: string]: any;
};

const Page: React.FC = () => {
  const user = useSelector((state: RootState) => state.user.user);

  const { statusBarHeight } = useWindowInfo();
  const [value, setValue] = useState<string>('');
  const [currentTenant, setCurrentTenant] = useState<any>('');

  const [selectPageData, setSelectPageData] = useState<SelectPageDataType | null>(null);
  const [selectData, setSelectData] = useState<listType[]>([]);
  const [list, setList] = useState<listType[]>([]);

  useLoad(() => {
    // 页面数据
    setSelectPageData(getData('selectPageData'));

    // 默认勾选
    setSelectData(getData('selectPageData')?.defaultValue || []);

    // 清空
    resetData('selectPageData');
  });

  useEffect(() => {
    // 接口数据
    getList();
    // setList(paramsData);

    getTenantDetail();
  }, [selectPageData]);

  useEffect(() => {
    getTenantDetail();
  }, [list]);

  const getTenantDetail = async () => {
    try {
      const res = (await queryCurrentTenantIdentity()) || [];
      const str = res.data
        ?.map((item: any) => {
          return list.find((sub: any) => sub.dataKey == item);
        })
        ?.map((item: any) => item?.dataValue)
        ?.join(',');
      console.log(str);
      setCurrentTenant(str);
    } catch (error) {}
  };

  function renameKeys(data: any[]) {
    return data.map((item) => {
      // 创建新对象，复制现有属性并重命名
      const newItem = {
        dataKey: item.id,
        dataValue: item.name,
        ...item
      };
      return newItem;
    });
  }

  const getList = async (keyWord?: string) => {
    try {
      Taro.showLoading({
        title: '加载中',
        mask: true
      });
      const res = await post<API.Common.QueryTenantFieldsByBlockRes>(
        '/sysIdentityConfig/queryAllEnableSysIdentityConfig',
        { ...selectPageData?.params, keyWord },
        {
          customHost: 'Local'
        }
      );
      setList(renameKeys(res?.data?.records) || []);
      Taro.hideLoading();
      // setRefreshing(false);
    } catch (error) {
      console.log(error);
    }
  };

  const goBack = () => {
    // 回到上一级
    Taro.navigateBack({
      delta: 1
    });
  };

  return (
    <View className={`${styles['page']} flex`} style={{ paddingTop: statusBarHeight }}>
      <View className={`${styles['page__header']} line-bottom`}>
        <View
          onClick={() => {
            goBack();
          }}
        >
          <Icon name='left' color={mergeTheme.color_icon_base} size={iconSize} />
        </View>
        <View className={`${styles['page__header-title']} text-center`}>{selectPageData?.title}</View>
        <View style={{ opacity: 0 }}>
          <Icon name='left' color={mergeTheme.color_icon_base} size={iconSize} />
        </View>
      </View>
      {/* 内容区 */}
      <View className={`${styles['page__container']} flex`}>
        <View className='flex flex-row mb-20'>
          <Text className='text-tip'>当前所属公司：</Text>
          <Text className='text-subtitle flex-1'>{user?.companyInfo?.name}</Text>
        </View>
        <View className='flex flex-row mb-20'>
          <Text className='text-tip'>服务客户身份：</Text>
          <Text className='text-subtitle flex-1'>{currentTenant || '-'}</Text>
        </View>
        <View className='flex flex-row mb-20'>
          <Text className='text-tip'>请选择客户的实际身份（可多选），不在本公司服务范围则无法成为客户。</Text>
        </View>
      </View>
      <View className={`${styles['page__content-title']} flex`}>
        <Text className='text-title'>客户身份（可多选）</Text>
      </View>
      <View className={` ${styles['page__content']} flex`}>
        <CheckboxTag
          allKey=''
          value={selectData.map((item: listType) => item.dataKey)}
          onChange={(val) => {
            const obj = list
              .filter((item: listType) => val.includes(item.dataKey))
              ?.map((item: listType) => {
                return {
                  dataKey: item.dataKey,
                  dataValue: item.dataValue
                };
              });
            console.log('list', obj);
            setSelectData(obj);
          }}
          fieldName={{
            keyName: 'dataValue',
            valueName: 'dataKey'
          }}
          isMultiple
          options={list}
        />
      </View>

      <FooterBtn
        onConfirm={() => {
          setData('selectValue', {
            selectPageData: selectPageData,
            selectList: selectData
          });
          goBack();
        }}
        onCancel={() => {
          goBack();
        }}
      />
    </View>
  );
};

export default Page;
