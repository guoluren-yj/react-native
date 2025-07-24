import { Modal } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';

import styles from './index.module.scss';

export default (props: { phone?: string; onCancel: () => void; calllAction: (newPhone: string) => void }) => {
  const { phone, onCancel, calllAction } = props;
  return (
    <Modal transparent visible>
      <View>
        <Text>您的手机号{phone}已成功绑定，您可以在“我的”-“手机号”中查看</Text>
      </View>
    </Modal>
  );
};
