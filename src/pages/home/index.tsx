// 新建一个函数组件
import { IStore, store } from '@/src/store/index';
import { setDebug } from '@/src/store/reducer/app-reducer';
import { changeLanguage } from '@/src/utils/i18n';
import { Button } from '@ant-design/react-native';
import { View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Provider, useDispatch, useSelector } from 'react-redux';

const mapStateToProps = (app: any) => ({
  app: app
});

const Home = () => {
  const { t } = useTranslation();

  return (
    <View>
      <Button
        onPress={() => {
          console.log('123', t('pages.client.text'));
        }}
      >
        点击1111
      </Button>
    </View>
  );
};

export default Home;
