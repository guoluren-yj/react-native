import { Image, Text, View } from '@tarojs/components';
import { pxTransform } from '@tarojs/taro';
import { useState } from 'react';

import { mergeTheme } from '@/theme';

import CardIcon from '@/components/card-icon';

import PlayeSlider, { formatTime } from '../playe-slider';

import PlayStartIcon from '@/assets/images/play_start.png';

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
      <View
        className={`flex flex-row items-center ${styles.component}`}
        style={{ borderColor: mergeTheme.brand_primary }}
      >
        <CardIcon
          style={{
            width: pxTransform(22),
            height: pxTransform(22),
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: pxTransform(22)
          }}
        >
          <Image className={styles['component-icon']} src={PlayStartIcon} />
        </CardIcon>
        <Text className={styles['component-text']} style={{ color: mergeTheme.brand_primary }}>
          {formatTime(props.time)}
        </Text>
      </View>
      <PlayeSlider visible={visible} onClose={() => setVisible(false)} url={props.url} time={props.time} />
    </View>
  );
};

export default PlayerButton;
