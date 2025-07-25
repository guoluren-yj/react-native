import { Button, Checkbox, Icon, Input, Modal } from '@ant-design/react-native';
import { Image, Text, View } from '@tarojs/components';
import { pxTransform } from '@tarojs/taro';

import styles from './index.module.scss';

type Tprops = {
  phone?: string;
  onCancel?: () => void;
  confirm: () => void;
};

export default (props: Tprops) => {
  const { phone, onCancel, confirm } = props;
  const footerBts = [
    {
      text: '确定',
      style: { color: '#999' },
      onPress: confirm
    },
    {
      text: '再想想',
      onPress: onCancel
    }
  ];

  const onChange = () => {};

  return (
    <Modal transparent visible footer={footerBts}>
      <View className='flex flex-col items-center'>
        <Text className=' text-title'>将消耗一次虚拟号权益，确定吗？</Text>
        <Text className=' text-tip mt-16 mb-32'>虚拟号权益1小时恢复默认</Text>
        <View className=' flex flex-row items-center'>
          <Checkbox onChange={onChange}></Checkbox>
          <Text className=' text-content'>30天内不再提示{phone}</Text>
        </View>
      </View>
    </Modal>
  );
};
