import { Image, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useEffect, useRef, useState } from 'react';

import HomeAddIcon from '@/assets/images/home_add.png';

import styles from './index.module.scss';

const DragButton = () => {
  return (
    <View className={styles['drag-button']}>
      <Image className={styles['drag-button-image']} src={HomeAddIcon} />
    </View>
  );
};

export default DragButton;
