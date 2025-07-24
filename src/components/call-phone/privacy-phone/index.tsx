import { Button, Icon, Input, Modal } from '@ant-design/react-native';
import { Image, Text, View } from '@tarojs/components';
import { pxTransform } from '@tarojs/taro';

import CallIcon from '@/assets/images/common/call_icon.png';

import styles from './index.module.scss';

type Tprops = {
  phone?: string;
  onCancel: () => void;
  calllAction: (newPhone: string) => void;
  loadPrivacyPhone: () => void;
};
export default (props: Tprops) => {
  const { phone, onCancel, calllAction, loadPrivacyPhone } = props;
  return (
    <Modal transparent visible>
      <View className={`flex flex-col items-center ${styles['component']}`}>
        <View className='flex flex-row justify-end w-full' onClick={onCancel}>
          <View className={styles['component-right']}>
            <Icon name='close' color='#C8C9CC' />
          </View>
        </View>
        <Image src={CallIcon} className={`mb-28 ${styles['component-icon']}`} />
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
      </View>
    </Modal>
  );
};
