import { Image, Text, View } from '@tarojs/components';
import { useState } from 'react';

import PlayeSlider, { formatTime } from '../playe-slider';

import PlayStartSamllIcon from '@/assets/images/play_start_samll.png';

import styles from './index.module.scss';

// <PlayerButton
//   time={45}
//   url='https://preuploadv2.viphrm.com/filemanager/preview/?path=288572/202401/115114283d424960bb85eff8b17932a3.mp3'
// />

type ComponentProps = {
  time: number;
  url: string;
};
const PlayerButton = (props: ComponentProps) => {
  const [visible, setVisible] = useState(false);

  return (
    <View
      onClick={() => {
        setVisible(true);
      }}
    >
      <View className={`flex flex-row items-center ${styles.component}`}>
        <Image className={styles['component-icon']} src={PlayStartSamllIcon} />
        <Text className={styles['component-text']}>{formatTime(props.time)}</Text>
      </View>
      <PlayeSlider visible={visible} onClose={() => setVisible(false)} url={props.url} time={props.time} />
    </View>
  );
};

export default PlayerButton;
