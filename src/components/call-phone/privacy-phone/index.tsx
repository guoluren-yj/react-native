import { Button, Icon, Input, Modal } from '@ant-design/react-native';
import { Image, Text, View } from '@tarojs/components';
import { pxTransform } from '@tarojs/taro';
import { useEffect } from 'react';

import { mergeTheme } from '@/theme';

import CallIcon from '@/assets/images/common/call_icon.png';

import styles from './index.module.scss';

type Tprops = {
  type: number;
  phone?: string;
  onCancel: () => void;
  calllAction: (newPhone: string) => void;
  loadPrivacyPhone: () => void;
};
export default (props: Tprops) => {
  const ThemeColor = mergeTheme.colorBrand6;

  const { phone, onCancel, calllAction, loadPrivacyPhone, type } = props;

  useEffect(() => {}, [phone]);

  const renderCallPhone = () => {
    return (
      <>
        <Text className='text-subtitle'>隐私号拨打</Text>
        <View className={styles['component-input-box']}>
          <View className={`flex flex-row align-center ${styles['component__phone-box']}`}>
            <View className={`${styles['component__phone-box-left-box']}`}>
              <Text className={`${styles['component__phone-box-left-box-text']}`}>虚拟号</Text>
            </View>
            <Text className={`${styles['component__phone-box-phone-text']}`}>15871810395</Text>
            <View className={`${styles['component__phone-box-right-box']}`}>
              <Text className={`${styles['component__phone-box-right-box-title']}`}>武汉</Text>
            </View>
          </View>
        </View>
        <Button type='primary' style={{ borderRadius: 36, width: '100%' }} onPress={loadPrivacyPhone}>
          拨打电话
        </Button>
        <Text className='text-hint mt-32'>
          当前工作手机号：135****6699 <Text style={{ color: ThemeColor }}> 修改</Text>
        </Text>
      </>
    );
  };

  const renderLoadPhone = () => {
    return (
      <>
        <Text className='text-subtitle'>生成虚拟号码</Text>
        <View className={styles['component-input-box']}>
          <Input
            style={{ width: '100%', height: '100%' }}
            styles={{
              prefix: { color: '#000' }
            }}
            placeholder='请输入号码'
            textAlign='center'
            placeholderTextColor='#C8C9CC'
          />
        </View>
        <Button type='primary' style={{ borderRadius: 36, width: '100%' }} onPress={loadPrivacyPhone}>
          生成虚拟号码
        </Button>
        <Text className='text-hint mt-32'>为保障通话质量，您的童话可能会被录音</Text>
      </>
    );
  };
  return (
    <Modal transparent visible>
      <View className={`flex flex-col items-center ${styles['component']}`}>
        <View className='flex flex-row justify-end w-full' onClick={onCancel}>
          <View className={styles['component-right']}>
            <Icon name='close' color='#C8C9CC' />
          </View>
        </View>
        <Image src={CallIcon} className={`mb-28 ${styles['component-icon']}`} />
        {type === 1 ? renderCallPhone() : renderLoadPhone()}
      </View>
    </Modal>
  );
};
