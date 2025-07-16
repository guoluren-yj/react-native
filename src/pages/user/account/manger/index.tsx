import { Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { pxTransform } from '@tarojs/taro';

import styles from './index.module.scss';

const AccountManger = () => {
  return (
    <View className={styles['page']}>
      <View
        onClick={() => {
          Taro.navigateTo({
            url: '/pages/user/account/edit-phone/index'
          });
        }}
      >
        <View className='flex flex-row items-center'>
          <Text className=' text-title'>账号管理</Text>
          <View className='flex flex-row items-center' style={{ marginLeft: 'auto', marginBottom: pxTransform(24) }}>
            <Text className=' text-title'>135****8850</Text>
            <Icon name='right' style={{ marginLeft: Number(pxTransform(18)) }} />
          </View>
        </View>
        <Text className=' text-subtitle'>修改成功后，可通过新手机号登录</Text>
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
        <Text className=' text-title'>注销账号 </Text>
        <Icon name='right' style={{ marginLeft: 'auto' }} />
      </View>
    </View>
  );
};
export default AccountManger;
