// 新建一个函数组件
import { View } from '@tarojs/components';
import { Button } from '@ant-design/react-native';
import Taro from '@tarojs/taro';
import { useTranslation } from 'react-i18next';
import { changeLanguage } from '@/src/utils/i18n';

const home = () => {
  const { t } = useTranslation();
  return (
    <View>
      <Button
        onPress={() => {
          console.log(t('text.a'));
          changeLanguage('en');
        }}
      >
        点击
      </Button>
    </View>
  );
};

export default home;
