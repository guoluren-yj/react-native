import { Button, Checkbox, Icon, Input, Modal } from '@ant-design/react-native';
import { Image, Text, View } from '@tarojs/components';
import { pxTransform } from '@tarojs/taro';

import styles from './index.module.scss';

type Tprops = {
  phone?: string;
  onCancel?: () => void;
  selectCity: () => void;
};

export default (props: Tprops) => {
  const { phone, onCancel, selectCity } = props;
  const footerBts = [
    {
      text: '确定',
      style: { color: '#999' },
      onPress: selectCity
    },
    {
      text: '再想想',
      onPress: onCancel
    }
  ];

  const onChange = () => {};

  return (
    <Modal transparent visible footer={footerBts} title='将消耗一次虚拟号权益，确定吗？'>
      <View className='flex flex-col items-center'>
        <Text>虚拟号权益1小时恢复默认</Text>
        <View className=' flex flex-col items-center'>
          <Checkbox onChange={onChange}>Checkbox</Checkbox>
          <Text>当前虚拟号：{phone}</Text>
        </View>
      </View>
    </Modal>
  );
};
