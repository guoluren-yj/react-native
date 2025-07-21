import { mergeTheme } from '@/theme';
import { Button, Icon } from '@ant-design/react-native';
import { ScrollView, Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useEffect, useState } from 'react';

import fetchApi from '@/utils/http';
import { StorageKeys, getStorage, setStorage } from '@/utils/storage';

import styles from './index.module.scss';

const ChangCompanyList = () => {
  const [selectedCompany, setSelectedCompany] = useState(-1);
  const [companyList, setCompanyList] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getCompanyList();
  }, []);

  const getCompanyList = async () => {
    try {
      const cid = await getStorage(StorageKeys.Cid);
      if (cid) {
        setSelectedCompany(cid);
      }
      Taro.showLoading({
        title: '加载中'
      });
      setLoading(true);
      const res: any = await fetchApi('GET', '/personalCenter/companyTenantList');
      if (res.result === 0) {
        setCompanyList(res.data.records);
      }
    } catch (error) {
      console.log('error', error);
    } finally {
      setLoading(false);
      Taro.hideLoading();
    }
  };

  const checkOpenApp = async (item: any) => {
    try {
      Taro.showLoading({
        title: '加载中'
      });
      const res: any = await fetchApi(
        'GET',
        '/personalCenter/companyTenantList',
        {},
        {
          customService: 'PermissionServer'
        }
      );
      if (res.result === 0) {
        setCompanyList(res.data.records);
      }
    } catch (error) {
      console.log('error', error);
    } finally {
      Taro.hideLoading();
    }
  };

  const sure = async () => {
    if (selectedCompany === -1) {
      Taro.showToast({
        title: '请选择公司'
      });
      return;
    }

    //     await setStorage(StorageKeys.Cid, item.companyVo.id);
    // checkOpenApp(item);
  };

  const renderItem = (item: any, index: number) => {
    return (
      <View
        key={index}
        className={`line-top ${styles['page-item']}`}
        onClick={async () => {
          console.log('item', item);
          setSelectedCompany(index);
        }}
      >
        <Text
          className='text-title'
          style={{
            color: selectedCompany === index ? mergeTheme.colorBrand6 : '#333333'
          }}
        >
          {item.companyVo.name}
        </Text>
        {selectedCompany === index ? (
          <Icon style={{ marginLeft: 'auto' }} name='check' color={mergeTheme.colorBrand6} />
        ) : null}
      </View>
    );
  };
  return (
    !loading && (
      <View className={`'page-container' ${styles['page']}`}>
        <Text className={`${styles['page-top']} text-title`}>请选择公司</Text>
        <ScrollView className={styles['page-list']}>
          {!!companyList.length && companyList.map((item, index) => renderItem(item, index))}
        </ScrollView>
        <View className={styles['page-bottom']}>
          <Button
            type='primary'
            style={{
              borderRadius: 32
            }}
            onPress={sure}
          >
            确定
          </Button>
        </View>
      </View>
    )
  );
};
export default ChangCompanyList;
