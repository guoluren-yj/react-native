// 新建一个函数组件
import { setDebug } from '@/src/store/reducer/app-reducer';
import { IStore, store } from '@/src/store/store';
import { changeLanguage } from '@/src/utils/i18n';
import { Button } from '@ant-design/react-native';
import { View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Provider, useDispatch, useSelector } from 'react-redux';

import Children from './children';

const mapStateToProps = (app: any) => ({
  app: app
});

const Home = () => {
  const { t } = useTranslation();

  return (
    <Provider store={store}>
      <Button
        onPress={() => {
          console.log(t('text.a'));
          changeLanguage('en');
        }}
      >
        点击
      </Button>
      <Children></Children>
    </Provider>
  );
};

export default Home;
