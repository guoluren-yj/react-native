import Taro from '@tarojs/taro';
import { Alert, Linking, NativeModules, PermissionsAndroid, Platform } from 'react-native';

import fetchApi from '@/utils/http';

import { requestFileAndWritePermission, requestFilePermission } from '../upload/select-photo/permisson';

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

export const updateAction = async (updateUrl: string, t: any) => {
  if (!updateUrl) {
    Taro.showToast({
      title: t('user.appUpdate.down.err'),
      icon: 'none'
    });
    return;
  }

  if (Platform.OS === 'android') {
    // const hasWritePermission = await requestFileAndWritePermission();
    // if (!hasWritePermission) {
    //   Alert.alert(t('user.appUpdate.permission.title'), t('user.appUpdate.permission.content'), [
    //     { text: t('common:button.goSetting'), onPress: () => Linking.openSettings() }
    //   ]);
    //   return;
    // }
    // const hasPermission = await requestFilePermission();
    // if (!hasPermission) {
    //   Alert.alert('需要文件存储权限才能安装文件', '请前往设置开启文件存储权限', [
    //     { text: '去设置', onPress: () => Linking.openSettings() }
    //   ]);
    //   return;
    // }
    // const res = await ReactNativeManager.checkAppPermission();
    // if (!res) {
    //   return;
    // }

    ReactNativeManager.showUpdate({ updateUrl, progressTitle: t('user.appUpdate.down.loading') });
    return;
  }

  try {
    const newUpdateUrl = updateUrl;
    const supported = await Linking.canOpenURL(newUpdateUrl);

    if (supported) {
      await Linking.openURL(newUpdateUrl);
    } else {
      // alert(`无法打开链接: ${url}`);
      console.log('无法打开链接!');
    }
  } catch (error) {
    console.log('打开链接出错:', error);
  }

  // Taro.showToast({
  //   title: t('user.appUpdate.down.err1'),
  //   icon: 'none'
  // });

  // props.onCancel();
};
