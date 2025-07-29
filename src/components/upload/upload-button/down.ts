import Taro from '@tarojs/taro';
import { Alert, Linking, Platform } from 'react-native';
import RNFS from 'react-native-fs';
import { PERMISSIONS, RESULTS, check, request } from 'react-native-permissions';

export const DownloadDirectoryPath = RNFS.DownloadDirectoryPath;
export const DocumentDirectoryPath = RNFS.DocumentDirectoryPath;

export const checkDownloadPermission = async () => {
  let permission;

  if (Platform.OS === 'android') {
    if (Platform.Version >= 33) {
      permission = PERMISSIONS.ANDROID.READ_MEDIA_IMAGES;
    } else if (Platform.Version >= 30) {
      permission = PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE;
    } else {
      permission = PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE;
    }
  } else {
    // iOS 不需要显式权限
    return true;
  }

  const status = await check(permission);

  if (status === RESULTS.GRANTED) {
    return true;
  } else if (status === RESULTS.DENIED) {
    const res = await request(permission);
    return res === RESULTS.GRANTED;
  } else {
    Alert.alert('需要权限', '请前往设置开启文件访问权限', [
      { text: '取消', style: 'cancel' },
      { text: '去设置', onPress: () => Linking.openSettings() }
    ]);
    return false;
  }
};

export const currentFileExists = async (filePath: string) => {
  // 3. 检查文件是否已存在
  const fileExists = await RNFS.exists(filePath);
  if (fileExists) {
    console.info('文件已存在');
    return true;
  }
  return false;
};

/** 下载文件 */
const downloadFile = async (fileUrl: string, fileName = '') => {
  try {
    console.info('开始下载文件 ====>', fileName);
    const name = `${new Date().getTime()}-${fileName || ''}`;
    const url = fileUrl || '';

    // 1. 检查权限
    const hasPermission = await checkDownloadPermission();
    if (!hasPermission) {
      return Promise.reject();
    }

    // 2. 获取下载路径
    const downloadDir = Platform.select({
      ios: DownloadDirectoryPath,
      android: DownloadDirectoryPath
    });

    const filePath = `${downloadDir}/${name}`;

    // 3. 检查文件是否已存在
    const isSameName = await currentFileExists(filePath);
    if (isSameName) {
      console.info('文件已存在 ====>', name);
      return filePath;
    }

    // 4. 执行下载
    const options = {
      fromUrl: url,
      toFile: filePath,
      background: true,
      discretionary: true // iOS 后台下载
    };

    const download = RNFS.downloadFile(options);
    const { statusCode } = await download.promise;

    if (statusCode !== 200) {
      console.info('下载失败, 错误码 ====>', statusCode);
      return Promise.reject(statusCode);
    }

    const documentDir = Platform.select({
      ios: DocumentDirectoryPath,
      android: DocumentDirectoryPath
    });

    const targetPath = `${documentDir}/${name}`;

    // 复制文件到app沙盒用于打开文档
    await RNFS.copyFile(filePath, targetPath);

    console.info('文件下载完成 ====>', fileName);

    return filePath;
  } catch (err) {
    console.info('文件下载错误 ====>', err);
    return Promise.reject(err);
  }
};

/** 处理下载 */
export const handleDownload = async (fileList: API.Common.FileType[]) => {
  try {
    await Promise.all([...fileList?.map((item) => downloadFile(item.fileUrl, item.fileName))]);
    Taro.showToast({
      title: '下载完成',
      icon: 'none'
    });
  } catch (err: any) {
    console.info('下载失败', err);
  }
};
