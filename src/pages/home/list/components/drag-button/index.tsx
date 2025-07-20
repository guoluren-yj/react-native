import { Image, View } from '@tarojs/components';
import { useState } from 'react';
import { View as Interactable } from 'react-native-interactable';

import AddModal from '../add-modal';

import HomeAddIcon from '@/assets/images/home_add.png';

import styles from './index.module.scss';

const DragButton = () => {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Interactable
        snapPoints={[
          { x: -150, y: -250 },
          { x: 150, y: -250 },
          { x: -150, y: -120 },
          { x: 150, y: -120 },
          { x: -150, y: 0 },
          { x: 150, y: 0 },
          { x: -150, y: 120 },
          { x: 150, y: 120 },
          { x: -150, y: 250 },
          { x: 150, y: 250 },
          { x: -150, y: 330 },
          { x: 150, y: 330, tension: 50, damping: 0.9 }
        ]}
        initialPosition={{ x: 150, y: 330 }}
      >
        <View className={styles['drag-button']} onClick={() => setVisible(true)}>
          <Image className={styles['drag-button-image']} src={HomeAddIcon} />
        </View>
      </Interactable>
      <AddModal visible={visible} onClose={() => setVisible(false)} />
    </>
  );

  // return (
  //   <>
  //           <View className={styles['drag-button']} onClick={() => setVisible(true)}>
  //         <Image className={styles['drag-button-image']} src={HomeAddIcon} />
  //     </View>
  //     <AddModal visible={visible} onClose={() => setVisible(false)} />
  //   </>
  // )
};

export default DragButton;
