import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import CardNational from '@/assets/images/client/card-national.png';
import CardPortrait from '@/assets/images/client/card-portrait.png';

import styles from './index.scss';

export default function UploadAvatarCard() {
  return (
    <View style={styles['card-container']}>
      <View style={styles.left}>
        <Text style={styles.title}>上传人像面</Text>
        <Text style={styles.subtitle}>上传您的身份证人像面</Text>
      </View>
      <TouchableOpacity style={styles.right}>
        <View style={styles.idCardBg}>
          <Image source={CardPortrait} style={styles.avatar} />
        </View>
        <View style={styles.cameraCircle}>
          <Image source={CardNational} style={styles.cameraIcon} />
        </View>
      </TouchableOpacity>
    </View>
  );
}
