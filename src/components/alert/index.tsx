import { Modal } from '@ant-design/react-native';
import { Text } from '@tarojs/components';
import { pxTransform } from '@tarojs/taro';
import { useTranslation } from 'react-i18next';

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
  const { t } = useTranslation(['common']);

  const { content, title = t('common:button.title'), footerButtons, onCancel, onConfirm } = props;
  const footerBts = [
    {
      text: t('common:button.cancel'),
      style: { color: '#999' },
      onPress: onCancel
    },
    {
      text: t('common:button.confirm'),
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
