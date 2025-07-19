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
    console.log('文件已存在');
    return true;
  }
  return false;
};

const downloadFile = async (url: string, filename: string) => {
  try {
    // 1. 检查权限
    const hasPermission = await checkDownloadPermission();
    if (!hasPermission) throw new Error('Permission denied');

    // 2. 获取下载路径
    const downloadDir = Platform.select({
      ios: DownloadDirectoryPath,
      android: DownloadDirectoryPath
    });
    const filePath = `${downloadDir}/${filename}`;

    // 3. 检查文件是否已存在
    if (await currentFileExists(filePath)) {
      console.log('文件已存在，直接返回路径');
      return filePath;
    }

    // 4. 执行下载
    const options = {
      fromUrl: url,
      toFile: filePath,
      background: true,
      discretionary: true, // iOS 后台下载
      progress: (res: any) => {
        const percent = ((res.bytesWritten / res.contentLength) * 100).toFixed(1);
        console.log(`下载进度: ${percent}%`);
      }
    };

    const download = RNFS.downloadFile(options);
    const { statusCode } = await download.promise;

    if (statusCode !== 200) {
      throw new Error(`下载失败，状态码: ${statusCode}`);
    }

    const documentDir = Platform.select({
      ios: DocumentDirectoryPath,
      android: DocumentDirectoryPath
    });

    const targetPath = `${documentDir}/${filename}`;

    // 复制文件到app沙盒用于打开文档
    await RNFS.copyFile(filePath, targetPath);

    console.log('文件复制完成');

    return filePath;
  } catch (err) {
    console.error('下载出错:', err);
    throw err;
  }
};

export const handleDownload = async (url: string, fileName: string) => {
  try {
    const fileUrl = url;
    const savedPath = await downloadFile(fileUrl, fileName);
    console.log('下载完成', `文件已保存到: ${savedPath}`, [{ text: '确定' }]);
  } catch (err: any) {
    console.log('下载失败', err.message);
  }
};
