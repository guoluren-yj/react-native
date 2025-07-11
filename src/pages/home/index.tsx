// 新建一个函数组件
import { Button, Drawer } from '@ant-design/react-native';
import { ScrollView, View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Provider, useDispatch, useSelector } from 'react-redux';

import DrawerContent from './components/drawer-content';
import { Header } from '@/src/components/Header';

const mapStateToProps = (app: any) => ({
  app: app
});

const Home = () => {
  const drawer: any = useRef();

  const onOpenChange = (isOpen: any) => {
    console.log('111');
    if (!isOpen) Taro.showTabBar({ animation: false });
  };

  useDidShow(() => {
    console.log('componentDidShow');
  });

  return (
    <Drawer
      sidebar={<DrawerContent />}
      position='left'
      open={false}
      drawerRef={(el: any) => (drawer.current = el)}
      onOpenChange={onOpenChange}
      drawerBackgroundColor='#ccc'
    >
      <View style={{ flex: 1 }}>
        <Header title='首页111' />
        <Button
          onPress={() => {
            Taro.hideTabBar({ animation: false });
            drawer.current && drawer.current?.openDrawer();
          }}
        >
          Open drawer
        </Button>
      </View>
    </Drawer>
  );
};

export default Home;
