import { Button } from '@ant-design/react-native';
import { ScrollView, Text, View } from '@tarojs/components';
import { useTranslation } from 'react-i18next';

import { pxTransformNumber } from '@/utils/tools';

import styles from './index.module.scss';

type Props = {
  onConfirm?: () => void;
  onCancel?: () => void;
};

const ButtonGroup = (props: Props) => {
  const { t } = useTranslation(['components', 'common']);
  const { onConfirm, onCancel } = props;

  return (
    <View className={`${styles['component']} flex flex-row justify-between line-top`}>
      {onCancel && (
        <Button className='flex-1' style={{ borderRadius: 999 }} onPress={onCancel}>
          {t('common:button.cancel')}
        </Button>
      )}
      {onConfirm && onCancel && <View style={{ width: pxTransformNumber(20), height: 1, opacity: 0 }} />}
      {onConfirm && (
        <Button className='flex-1' style={{ borderRadius: 999 }} onPress={onConfirm} type='primary'>
          {t('common:button.confirm')}
        </Button>
      )}
    </View>
  );
};

export default ButtonGroup;
