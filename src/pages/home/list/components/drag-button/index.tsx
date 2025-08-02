import { Image, View } from '@tarojs/components';
import Taro, { pxTransform } from '@tarojs/taro';
import { Fragment, useState } from 'react';
import { PanResponder, TouchableOpacity } from 'react-native';
import { View as Interactable } from 'react-native-interactable';

import CardIcon from '@/components/card-icon';

import AddModal from '../add-modal';

import HomeAddIcon from '@/assets/images/home_add.png';

import styles from './index.module.scss';

const DragButton = () => {
  const [visible, setVisible] = useState(false);

  // return (
  //   <>
  //     <Interactable
  //       snapPoints={[
  //         { x: -150, y: -250 },
  //         { x: 150, y: -250 },
  //         { x: -150, y: -120 },
  //         { x: 150, y: -120 },
  //         { x: -150, y: 0 },
  //         { x: 150, y: 0 },
  //         { x: -150, y: 120 },
  //         { x: 150, y: 120 },
  //         { x: -150, y: 250 },
  //         { x: 150, y: 250 },
  //         { x: -150, y: 330 },
  //         { x: 150, y: 330, tension: 50, damping: 0.9 }
  //       ]}
  //       initialPosition={{ x: 150, y: 330 }}
  //       pointerEvents='box-none'
  //     >
  //       <TouchableOpacity
  //         style={{ width: 100, height: 100, backgroundColor: 'red' }}
  //         onPress={() => {
  //           console.log('11111');
  //         }}
  //       >
  //         <View
  //           className={styles['drag-button']}
  //           onClick={() => {
  //             setVisible(false);
  //           }}
  //         >
  //           <Image className={styles['drag-button-image']} src={HomeAddIcon} />
  //         </View>
  //       </TouchableOpacity>
  //     </Interactable>
  //     <AddModal visible={visible} onClose={() => setVisible(false)} />
  //   </>
  // );

  return (
    <>
      <View
        className={styles['drag-button1']}
        onClick={() => {
          setVisible(true);
        }}
        style={{ alignItems: 'center', justifyContent: 'center', borderRadius: pxTransform(120) }}
      >
        <CardIcon
          style={{
            width: pxTransform(120),
            height: pxTransform(120),
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: pxTransform(120)
          }}
        >
          <Image className={styles['drag-button1-image']} src={HomeAddIcon} />
        </CardIcon>
      </View>
      <AddModal visible={visible} onClose={() => setVisible(false)} />
    </>
  );
};

export default DragButton;
