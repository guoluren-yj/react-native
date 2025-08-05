import { Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { pxTransform } from '@tarojs/taro';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { shallowEqual, useSelector } from 'react-redux';

import styles from './index.module.scss';

const mapStateToProps = ({ user, home }: any) => ({
  user: user
});
const AccountManger = () => {
  const { t } = useTranslation(['user', 'common']);

  const { user } = useSelector(mapStateToProps, shallowEqual);

  useEffect(() => {
    Taro.setNavigationBarTitle({ title: t('user:user.account.title') });
  }, []);

  return (
    <View className={`line-top ${styles['page']}`}>
      <View
        onClick={() => {
          Taro.navigateTo({
            url: '/pages/user/account/edit-phone/index'
          });
        }}
      >
        <View className='flex flex-row items-center'>
          <Text className=' text-title'>{t('user:user.account.title')}</Text>
          <View className='flex flex-row items-center' style={{ marginLeft: 'auto', marginBottom: pxTransform(24) }}>
            <Text className=' text-title'>
              {user.userInfo?.loginAccount
                ? `${user.userInfo?.loginAccount.slice(0, 3)}****${user.userInfo?.loginAccount.slice(7, 11)}`
                : '-'}
            </Text>
            <Icon name='right' style={{ marginLeft: Number(pxTransform(18)) }} />
          </View>
        </View>
        <Text className=' text-content'>{t('user:user.account.editTips')}</Text>
      </View>
      <View
        className='flex flex-row items-center line-top'
        style={{ marginTop: pxTransform(28), paddingTop: pxTransform(26) }}
        onClick={() => {
          Taro.navigateTo({
            url: '/pages/user/account/close/index'
          });
        }}
      >
        <Text className=' text-title'>{t('user:user.account.loginOff')} </Text>
        <Icon name='right' style={{ marginLeft: 'auto' }} />
      </View>
    </View>
  );
};
export default AccountManger;
