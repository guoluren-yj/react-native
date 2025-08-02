import { Modal } from '@ant-design/react-native';
import { Text } from '@tarojs/components';
import { pxTransform } from '@tarojs/taro';

import { mergeTheme } from '@/theme';

type FooterButton = {
  text: string;
  style?: any;
  onPress: () => void;
};

type TProps = {
  content: string;
  title?: string;
  footerButtons?: FooterButton[];
  onCancel?: () => void;
  onConfirm?: () => void;
};
const Alert = (props: TProps) => {
  const { content, title = '提示', footerButtons, onCancel, onConfirm } = props;
  const footerBts = [
    {
      text: '取消',
      style: { color: '#999' },
      onPress: onCancel
    },
    {
      text: '确定',
      style: { color: mergeTheme.brand_primary },
      onPress: onConfirm
    }
  ];
  return (
    <Modal
      styles={{
        header: {
          color: '#000',
          fontWeight: 'bold'
        },
        footer: {
          padding: Number(pxTransform(5))
        }
      }}
      title={title}
      transparent
      visible
      footer={footerButtons || footerBts}
    >
      <Text className=' text-subtitle mt-32 text-center'>{content}</Text>
    </Modal>
  );
};
export default Alert;
