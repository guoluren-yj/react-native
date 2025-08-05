import DocumentPicker, { pick, saveDocuments, types } from '@react-native-documents/picker';
import Taro from '@tarojs/taro';
import { Alert, Linking, Platform } from 'react-native';
import RNFS from 'react-native-fs';
import { PERMISSIONS, RESULTS, check, request } from 'react-native-permissions';

import i18n from '@/utils/i18n';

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
    Alert.alert(
      i18n.t('components:selectPhoto.needFileAccessPermissionAlert'),
      i18n.t('components:selectPhoto.goSettingPreFileUpload'),
      [
        { text: i18n.t('common:button.cancel'), style: 'cancel' },
        { text: i18n.t('common:button.goSetting'), onPress: () => Linking.openSettings() }
      ]
    );
    return false;
  }
};

export const currentFileExists = async (filePath: string) => {
  // 3. 检查文件是否已存在
  const fileExists = await RNFS.exists(filePath);
  if (fileExists) {
    // console.info('文件已存在');
    return true;
  }
  return false;
};

/** 下载文件 */
const downloadFile = async (fileUrl: string, fileName = '') => {
  try {
    // console.info('开始下载文件 ====>', fileName);
    const name = `${new Date().getTime()}-${fileName || ''}`;
    const url = fileUrl || '';

    // 1. 检查权限
    const hasPermission = await checkDownloadPermission();
    if (!hasPermission) {
      return Promise.reject();
    }

    // 2. 获取下载路径
    const downloadDir = Platform.select({
      ios: DownloadDirectoryPath || RNFS.DocumentDirectoryPath,
      android: DownloadDirectoryPath
    });

    const filePath = `${downloadDir}/crm${name}`;

    // 3. 检查文件是否已存在
    const isSameName = await currentFileExists(filePath);
    if (isSameName) {
      // console.info('文件已存在 ====>', name);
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
      // console.info('下载失败, 错误码 ====>', statusCode);
      return Promise.reject(statusCode);
    }

    const documentDir = Platform.select({
      ios: DocumentDirectoryPath,
      android: DocumentDirectoryPath
    });

    const targetPath = `${documentDir}/${name}`;

    // 复制文件到app沙盒用于打开文档
    await RNFS.copyFile(filePath, targetPath);

    // console.info('文件下载完成 ====>', fileName);

    return filePath;
  } catch (err) {
    // console.info('文件下载错误 ====>', err);
    return Promise.reject(err);
  }
};

/** 处理下载 */
export const handleDownload = async (fileList: API.Common.FileType[]) => {
  try {
    const res = await Promise.all([...fileList?.map((item) => downloadFile(item.fileUrl, item.fileName))]);
    // console.log(res, 'resresres');

    if (Platform.OS === 'ios') {
      exportDocumentPicker(res);
      return;
    }
    Taro.showToast({
      title: i18n.t('components:selectPhoto.downloadSuccess'),
      icon: 'none'
    });
  } catch (err: any) {
    // console.info('下载失败', err);
  }
};

const exportDocumentPicker = async (filesToExport: any[]) => {
  try {
    // 先检查文件是否存在
    // await checkFilesExist();

    // 转换为 DocumentPicker 需要的格式：{ uri: 'file://path' }
    const fileUris = filesToExport.map((path) => `file://${path}`);

    // 调用 DocumentPicker 导出
    const results = await saveDocuments({
      sourceUris: fileUris,
      fileName: ''
    });
    Taro.showToast({
      title: i18n.t('components:selectPhoto.importSuccess'),
      icon: 'none'
    });
    // console.log('导入结果:', results);
  } catch (err) {
    // console.error('导入错误:', err);
  }
};
