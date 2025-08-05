import { Text, View } from '@tarojs/components';
import Taro, { useLoad } from '@tarojs/taro';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

import type { RootState } from '@/store';
import useWindowInfo from '@/utils/hooks/use-window-info';
import { post } from '@/utils/http';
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
  const { t } = useTranslation(['commonPage', 'common']);
  const user = useSelector((state: RootState) => state.user);

  const { statusBarHeight } = useWindowInfo();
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
    Taro.setNavigationBarTitle({ title: t('commonPage:clientIdentity.customerIdentityPerson') });
  }, []);

  useEffect(() => {
    // 接口数据
    getList();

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
        title: t('common:message.loading'),
        mask: true
      });
      const res = await post<API.Common.QueryTenantFieldsByBlockRes>(
        '/sysIdentityConfig/queryAllEnableSysIdentityConfig',
        { ...selectPageData?.params, keyWord }
      );
      setList(renameKeys(res?.data?.records) || []);
      Taro.hideLoading();
      // setRefreshing(false);
    } catch (error) {}
  };

  const goBack = () => {
    // 回到上一级
    Taro.navigateBack({
      delta: 1
    });
  };

  return (
    <View className={`${styles['page']} flex`}>
      {/* 内容区 */}
      <View className={`${styles['page__container']} flex`}>
        <View className='flex flex-row mb-20'>
          <Text className='text-tip'>{t('commonPage:clientIdentity.content')}：</Text>
          <Text className='text-subtitle flex-1'>{user?.companyInfo?.companyName || '-'}</Text>
        </View>
        <View className='flex flex-row mb-20'>
          <Text className='text-tip'>{t('commonPage:clientIdentity.serviceCustomerIdentity')}：</Text>
          <Text className='text-subtitle flex-1'>{currentTenant || '-'}</Text>
        </View>
        <View className='flex flex-row mb-20'>
          <Text className='text-tip'>{t('commonPage:clientIdentity.selectCustomerIdentity')}</Text>
        </View>
      </View>
      <View className={`${styles['page__content-title']} flex`}>
        <Text className='text-title'>{t('commonPage:clientIdentity.customerIdentity')}</Text>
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
