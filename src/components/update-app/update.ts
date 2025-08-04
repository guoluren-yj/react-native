import Taro from '@tarojs/taro';
import { Alert, Linking, NativeModules, PermissionsAndroid, Platform } from 'react-native';

import fetchApi from '@/utils/http';

import { requestFilePermission, requestFileWritePermission } from '../upload/select-photo/permisson';

const ReactNativeManager = Platform.OS === 'android' ? NativeModules.ReactNativeManager : null;

// 判断 1.0.0 与 1.0.1 大小
export const compareVersions = (v1: string, v2: string) => {
  const parts1 = v1.split('.').map(Number);
  const parts2 = v2.split('.').map(Number);

  const maxLength = Math.max(parts1.length, parts2.length);

  for (let i = 0; i < maxLength; i++) {
    const num1 = parts1[i] || 0;
    const num2 = parts2[i] || 0;

    if (num1 > num2) return 1;
    if (num1 < num2) return -1;
  }

  return 0;
};

export const loadVersion = async () => {
  return fetchApi('POST', `/appVersion/queryLastVersion`, {
    appType: Platform.OS === 'ios' ? '2' : '1'
  });
};

export const updateAction = async (updateUrl: string) => {
  if (Platform.OS === 'android') {
    const hasPermission = await requestFilePermission();
    if (!hasPermission) {
      Alert.alert('需要文件存储权限才能安装文件', '请前往设置开启文件存储权限', [
        { text: '去设置', onPress: () => Linking.openSettings() }
      ]);
      return [];
    }
    const hasWritePermission = await requestFileWritePermission();
    if (!hasWritePermission) {
      Alert.alert('需要文件存储权限才能下载文件', '请前往设置开启文件存储权限', [
        { text: '去设置', onPress: () => Linking.openSettings() }
      ]);
      return [];
    }
    const res = await ReactNativeManager.checkAppPermission();
    if (!res) {
      return;
    }
    if (!updateUrl) {
      Taro.showToast({
        title: '缺少下载地址',
        icon: 'none'
      });
      return;
    }
    ReactNativeManager.showUpdate({ updateUrl });
    return;
  }

  Taro.showToast({
    title: '请联系客服下载',
    icon: 'none'
  });

  // props.onCancel();
};
