import { Image, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useEffect, useRef, useState } from 'react';

import AddModal from '../add-modal';

import HomeAddIcon from '@/assets/images/home_add.png';

import styles from './index.module.scss';

const DragButton = () => {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <View className={styles['drag-button']} onClick={() => setVisible(true)}>
        <Image className={styles['drag-button-image']} src={HomeAddIcon} />
      </View>
      <AddModal visible={visible} onClose={() => setVisible(false)} />
    </>
  );
};

export default DragButton;
