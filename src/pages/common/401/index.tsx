import { View } from '@tarojs/components';
import { useTranslation } from 'react-i18next';

const Page = () => {
  const { t } = useTranslation(['commonPage', 'common']);
  return <View className='flex flex-row justify-center'>{t('commonPage:quanxian.content')}</View>;
};

export default Page;
