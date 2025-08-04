import { Image, Text, View } from '@tarojs/components';
import { useTranslation } from 'react-i18next';

import EmptyIcon from '@/assets/images/home_empty.png';

import styles from './index.module.scss';

type Tprops = {
  src?: string;
  title?: string;
};
const Empty = (props: Tprops) => {
  const { t } = useTranslation(['components', 'common']);
  const { src = EmptyIcon, title = t('common:pagination.noData') } = props;
  return (
    <View className={styles['empty']}>
      <Image className={styles['empty-iamge']} src={src} />
      <Text className={styles['empty-title']}>{title}</Text>
    </View>
  );
};

export default Empty;
