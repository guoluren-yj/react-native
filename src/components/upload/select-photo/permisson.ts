import { Platform } from 'react-native';
import { PERMISSIONS, RESULTS, check, checkMultiple, request, requestMultiple } from 'react-native-permissions';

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
export const requestFileAndWritePermission = async () => {
  let permission: any = [];

  if (Platform.OS === 'android') {
    permission.push(PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE);
    permission.push(PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE);
  } else {
    // iOS不需要动态权限，直接返回true
    return true;
  }

  try {
    const checkResult = await checkMultiple(permission);
    console.log('checkResult:requestFileAndWritePermission', checkResult);

    if (
      checkResult[PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE] === RESULTS.GRANTED &&
      checkResult[PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE] === RESULTS.GRANTED
    ) {
      return true;
    }

    const requestResult = await requestMultiple(permission);
    console.log('requestResult:requestFileAndWritePermission', requestResult);

    return (
      requestResult[PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE] === RESULTS.GRANTED &&
      requestResult[PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE] === RESULTS.GRANTED
    );
  } catch (err) {
    console.log('requestFileAndWritePermission:', err);
    return false;
  }
};
