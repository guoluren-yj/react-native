// 新建一个函数组件
import { Button, Drawer } from '@ant-design/react-native';
import { ScrollView, View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import DrawerContent from './components/drawer-content';

import useModel from './model';

import styles from './index.module.scss';

const mapStateToProps = (app: any) => ({
  app: app
});

const Home = () => {
  const { drawer, onOpenChange } = useModel();
  const [visible, setVisible] = useState<boolean>(false);

  return (
    <View>
      <View
        style={{ marginTop: 100 }}
        onClick={() => {
          setVisible(true);
        }}
      >
        打开
      </View>
      <DrawerContent visible={visible} onClose={() => setVisible(false)} />
    </View>
  );
};

export default Home;
