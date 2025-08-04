import { Platform } from 'react-native';
import { PERMISSIONS, RESULTS, check, request } from 'react-native-permissions';

/**
 * 检查并申请相机访问权限
 */
export const requestCameraPermission = async () => {
  try {
    const permission: any = Platform.select({
      android: PERMISSIONS.ANDROID.CAMERA,
      ios: PERMISSIONS.IOS.CAMERA
    });
    const result = await check(permission);
    if (result === RESULTS.GRANTED) {
      return true;
    }
    const requestResult = await request(permission);
    return requestResult === RESULTS.GRANTED;
  } catch (err) {
    console.log(err, 'requestCameraPermission');
    return false;
  }
};

/**
 * 检查并申请相册访问权限
 */
export const requestPhtotPermission = async () => {
  try {
    const permission: any = Platform.select({
      android:
        Number(Platform.Version) >= 33
          ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
          : PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE,
      ios: PERMISSIONS.IOS.PHOTO_LIBRARY
    });

    const result = await check(permission);
    if (result === RESULTS.GRANTED) {
      return true;
    }
    const requestResult = await request(permission);
    return requestResult === RESULTS.GRANTED;
  } catch (err) {
    console.log(err, 'requestPhtotPermission');
    return false;
  }
};

/**
 * 检查并申请文件访问权限
 */
export const requestFilePermission = async () => {
  let permission;

  if (Platform.OS === 'android') {
    if (Platform.Version >= 33) {
      // Android 13+
      permission = PERMISSIONS.ANDROID.READ_MEDIA_IMAGES;
    } else {
      permission = PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE;
    }
  } else {
    // iOS不需要动态权限，直接返回true
    return true;
  }

  try {
    const checkResult = await check(permission);
    if (checkResult === RESULTS.GRANTED) {
      return true;
    }
    const requestResult = await request(permission);
    return requestResult === RESULTS.GRANTED;
  } catch (err) {
    console.log('requestFilePermission:', err);
    return false;
  }
};

/**
 * 检查并申请文件写入权限
 */
export const requestFileWritePermission = async () => {
  let permission;

  if (Platform.OS === 'android') {
    // 对于 Android < 13
    permission = PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE;

    // 对于 Android 13+
    if (Platform.Version >= 33) {
      permission = PERMISSIONS.ANDROID.WRITE_MEDIA_IMAGES;
      // 或者 WRITE_MEDIA_VIDEO/WRITE_MEDIA_AUDIO 根据你的需求
    }
  } else {
    // iOS不需要动态权限，直接返回true
    return true;
  }

  try {
    const checkResult = await check(permission);
    if (checkResult === RESULTS.GRANTED) {
      return true;
    }
    const requestResult = await request(permission);
    return requestResult === RESULTS.GRANTED;
  } catch (err) {
    console.log('requestFilePermission:', err);
    return false;
  }
};
