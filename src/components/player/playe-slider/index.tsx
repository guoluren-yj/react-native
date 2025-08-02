import { Icon } from '@ant-design/react-native';
import { Image, Slider, Text, View } from '@tarojs/components';
import { pxTransform } from '@tarojs/taro';
import { useEffect, useRef, useState } from 'react';
import { Modal } from 'react-native';
import TrackPlayer, {
  Event,
  State,
  usePlaybackState,
  useProgress,
  useTrackPlayerEvents
} from 'react-native-track-player';

import { mergeTheme } from '@/theme';

import CardIcon from '@/components/card-icon';

import PlayStartIcon from '@/assets/images/play_start.png';
import PlayStopIcon from '@/assets/images/play_stop.png';

import styles from './index.module.scss';

// 格式化时间为 MM:SS
export const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
};

type ComponentProps = {
  time: number;
  visible: boolean;
  url: string;
  onClose: () => void;
};

const PlayeSlider = (props: ComponentProps) => {
  const ThemeColor = mergeTheme.brand_primary;

  const { visible, url, onClose, time } = props;

  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const progress = useProgress();
  const seekTo = useRef(0);

  useEffect(() => {
    setupPlayer();

    return () => {
      TrackPlayer.reset();
    };
  }, []);

  useEffect(() => {
    if (visible) {
      loadTrack(url);
    } else {
      TrackPlayer.pause();
    }
  }, [url, visible]);

  useTrackPlayerEvents([Event.PlaybackState], async (event) => {
    if (event.state === State.Playing) {
      setIsPlaying(true);
    } else if (event.state === State.Paused || event.state === State.Stopped || event.state === State.Ended) {
      setIsPlaying(false);
      if (event.state === State.Ended) {
        trackPlayerSeekTo(0); //播放完了回到初始化状态
        await TrackPlayer.pause();
      }
    }
  });

  // 更新进度
  useEffect(() => {
    setPosition(progress.position);
  }, [progress.position]);

  // 初始化播放器
  const setupPlayer = async () => {
    await TrackPlayer.setupPlayer();
  };

  // 加载音轨
  const loadTrack = async (curretUrl: string) => {
    await TrackPlayer.load({
      id: '1',
      url: curretUrl // 替换为你的MP3文件URL
    });
  };

  // 处理播放/暂停
  const togglePlayback = async () => {
    if (isPlaying) {
      await TrackPlayer.pause();
    } else {
      await TrackPlayer.play();
    }
  };

  // 滑动条值改变时
  const onSlidingStart = (res: any) => {
    const value = res.detail.value;
    trackPlayerSeekTo(value);
    seekTo.current = value;
    setPosition(value);
  };

  const onValueChange = (res: any) => {
    const value = res.detail.value;
    trackPlayerSeekTo(value);
    seekTo.current = value;
    setPosition(value);
  };

  const trackPlayerSeekTo = async (value: number) => {
    await TrackPlayer.seekTo(value);
  };

  return (
    <Modal visible={visible} transparent>
      <View className={styles['modal__content']}>
        <View className={styles['modal__center']}>
          <View className={`flex flex-row items-center ${styles['modal__center-content']}`}>
            <View onClick={togglePlayback}>
              <CardIcon
                style={{
                  width: pxTransform(80),
                  height: pxTransform(80),
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: pxTransform(80)
                }}
              >
                <Image
                  className={styles['modal__center-content-icon']}
                  src={isPlaying ? PlayStopIcon : PlayStartIcon}
                />
              </CardIcon>
            </View>
            <View className={`flex flex-col ${styles['modal__center-content-slider-box']}`}>
              <View
                className={`flex flex-row items-center justify-between  ${styles['modal__center-content-slider-box-top']}`}
              >
                <Text className='fs-20 text-gray-6'>{formatTime(position)}</Text>
                <Text className='fs-20 text-gray-6'>{formatTime(time)}</Text>
              </View>
              <Slider
                className={styles['modal__center-content-slider-box-slider']}
                step={1}
                value={position}
                min={0}
                max={time}
                activeColor={ThemeColor}
                blockColor={ThemeColor}
                onChange={onSlidingStart}
                onChanging={onValueChange}
              />
            </View>
          </View>
          <View className={styles['modal__center-close']} onClick={onClose}>
            <Icon name='close-circle' />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default PlayeSlider;
