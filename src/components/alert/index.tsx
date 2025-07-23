import { Modal } from '@ant-design/react-native';
import { Text } from '@tarojs/components';

type FooterButton = {
  text: string;
  style?: any;
  onPress: () => void;
};

type TProps = {
  content: string;
  title?: string;
  footerButtons: FooterButton[];
};
const Alert = (props: TProps) => {
  const { content, title = '提示', footerButtons } = props;
  return (
    <Modal
      styles={{
        header: {
          color: '#000',
          fontWeight: 'bold'
        }
      }}
      title={title}
      transparent
      visible
      footer={footerButtons}
    >
      <Text className=' text-subtitle mt-32 text-center'>{content}</Text>
    </Modal>
  );
};
export default Alert;
