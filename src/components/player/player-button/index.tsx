import { Image, Text, View } from '@tarojs/components';
import { useState } from 'react';

import PlayeSlider from '../playe-slider';

import PlayStartSamllIcon from '@/assets/images/play_start_samll.png';

import styles from './index.module.scss';

type ComponentProps = {
  time: string;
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
        <Text className={styles['component-text']}>{props.time}</Text>
      </View>
      <PlayeSlider visible={visible} onClose={() => setVisible(false)} url={props.url} />
    </View>
  );
};

export default PlayerButton;
