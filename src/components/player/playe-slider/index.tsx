import { Icon } from '@ant-design/react-native';
import { Image, Slider, Text, View } from '@tarojs/components';
import { useEffect, useRef, useState } from 'react';
import { Modal } from 'react-native';
import TrackPlayer, { usePlaybackState, useProgress } from 'react-native-track-player';

import PlayStopIcon from '@/assets/images/play_stop.png';

import styles from './index.module.scss';

type ComponentProps = {
  visible: boolean;
  url: string;
  onClose: () => void;
};

const PlayeSlider = (props: ComponentProps) => {
  const { visible, url, onClose } = props;

  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [position, setPosition] = useState(0);
  const playbackState = usePlaybackState();
  const progress = useProgress();
  const isSeeking = useRef(false);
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
    }
  }, [url, visible]);

  // 更新播放状态
  useEffect(() => {
    if (playbackState === State.Playing) {
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
    }
  }, [playbackState]);

  // 更新进度
  useEffect(() => {
    if (!isSeeking.current) {
      setPosition(progress.position);
    }
  }, [progress.position]);

  // 处理播放/暂停
  const togglePlayback = async () => {
    if (isPlaying) {
      await TrackPlayer.pause();
    } else {
      await TrackPlayer.play();
    }
  };

  // // 格式化时间为 MM:SS
  // const formatTime = (seconds) => {
  //   const mins = Math.floor(seconds / 60);
  //   const secs = Math.floor(seconds % 60);
  //   return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  // };

  // // 滑动条值改变时
  // const onSlidingStart = (value) => {
  //   isSeeking.current = true;
  //   seekTo.current = value;
  //   setPosition(value);
  // };

  // const onValueChange = (value) => {
  //   seekTo.current = value;
  //   setPosition(value);
  // };

  // const onSlidingComplete = async (value) => {
  //   await TrackPlayer.seekTo(value);
  //   isSeeking.current = false;
  // };

  // // 初始化播放器
  // const setupPlayer = async () => {
  //   await TrackPlayer.setupPlayer();
  // };

  // // 加载音轨
  // const loadTrack = async (curretUrl: string) => {
  //   await TrackPlayer.load({
  //     id: '1',
  //     url: curretUrl // 替换为你的MP3文件URL
  //   });

  //   // 获取音轨时长
  //   const track = await TrackPlayer.getCurrentTrack();
  //   const trackObj = await TrackPlayer.getTrack(track);
  //   setDuration(trackObj.duration || 0);
  // };

  return (
    <Modal visible={visible} transparent>
      <View className={styles['modal__content']}>
        <View className={styles['modal__center']}>
          <View className={`flex flex-row items-center ${styles['modal__center-content']}`}>
            <Image className={styles['modal__center-content-icon']} src={PlayStopIcon} />
            <View className={`flex flex-col ${styles['modal__center-content-slider-box']}`}>
              <View
                className={`flex flex-row items-center justify-between  ${styles['modal__center-content-slider-box-top']}`}
              >
                <Text className='fs-20 text-gray-6'>10:02</Text>
                <Text className='fs-20 text-gray-6'>15:45</Text>
              </View>
              <Slider
                className={styles['modal__center-content-slider']}
                step={1}
                value={100}
                min={50}
                max={200}
                activeColor='#2660FF'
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
