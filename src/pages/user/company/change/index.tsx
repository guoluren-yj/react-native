import { Button, Icon } from '@ant-design/react-native';
import { ScrollView, Text, View } from '@tarojs/components';
import Taro, { pxTransform } from '@tarojs/taro';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { mergeTheme } from '@/theme';
import { getCid } from '@/utils/auth';
import useLogin from '@/utils/hooks/use-login';

import { companyTenantList } from '@/services/user';

import styles from './index.module.scss';

const ChangCompanyList = () => {
  const { t } = useTranslation(['user', 'common']);

  const { checkOpenApp } = useLogin();
  const insets = useSafeAreaInsets();
  const ThemeColor = mergeTheme.brand_primary;

  const { userInfo: storeUserInfo } = useSelector((state: RootState) => state.user);

  const [selectedCompany, setSelectedCompany] = useState(-1);
  const [companyList, setCompanyList] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    Taro.setNavigationBarTitle({ title: t('user.changeCompany.title') });
    getCompanyList();
  }, []);

  const getCompanyList = async () => {
    try {
      const cid = getCid();
      Taro.showLoading({
        title: t('common:message.loading')
      });
      setLoading(true);
      const res: any = await companyTenantList();
      if (res.result === 0) {
        const list = res.data.records;
        setCompanyList(list);
        if (cid) {
          const index = list.findIndex((item: any) => item.companyVo.companyId === cid);
          setSelectedCompany(index);
        }
      }
    } catch (error) {
    } finally {
      setLoading(false);
      Taro.hideLoading();
    }
  };

  const sure = async () => {
    if (selectedCompany === -1) {
      Taro.showToast({
        title: t('user:user.changeCompany.selectCompany')
      });
      return;
    }
    const item: any = companyList[selectedCompany];
    try {
      checkOpenApp(storeUserInfo, item);
    } catch (error) {}
  };

  const renderItem = (item: any, index: number) => {
    return (
      <View
        key={index}
        className={`line-top ${styles['page-item']}`}
        onClick={async () => {
          setSelectedCompany(index);
        }}
      >
        <Text
          className='text-subtitle'
          style={{
            color: selectedCompany === index ? ThemeColor : '#333333',
            marginRight: pxTransform(60)
          }}
        >
          {item.companyVo.name}
        </Text>
        {selectedCompany === index ? <Icon style={{ marginLeft: 'auto' }} name='check' color={ThemeColor} /> : null}
      </View>
    );
  };
  return (
    !loading && (
      <View
        className={`'page-container' ${styles['page']}`}
        style={{ paddingBottom: insets.bottom + pxTransform(150) }}
      >
        <Text className={`${styles['page-top']} text-title`}>{t('user:user.changeCompany.selectCompany')}</Text>
        <ScrollView className={styles['page-list']}>
          {!!companyList.length && companyList.map((item, index) => renderItem(item, index))}
        </ScrollView>
        <View className={styles['page-bottom']} style={{ bottom: insets.bottom + pxTransform(50) }}>
          <Button
            type='primary'
            style={{
              borderRadius: 32,
              backgroundColor: ThemeColor,
              borderWidth: 0
            }}
            onPress={sure}
          >
            {t('common:button.confirm')}
          </Button>
        </View>
      </View>
    )
  );
};
export default ChangCompanyList;
