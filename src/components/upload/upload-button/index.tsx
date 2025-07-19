import { Button, Icon } from '@ant-design/react-native';
import DocumentPicker, { pick, types } from '@react-native-documents/picker';
import { viewDocument } from '@react-native-documents/viewer';
import { Text, View } from '@tarojs/components';
import Taro, { chooseImage, pxTransform } from '@tarojs/taro';
import { useState } from 'react';
import { Alert, Linking, Platform } from 'react-native';
import { PERMISSIONS, RESULTS, check, request } from 'react-native-permissions';

import { uploadFile } from '@/utils/uploadFile';

import ModalPopup from '@/components/modal-popup-select';

import FileList, { FileListType } from '../file-list';
import { handleDownload } from './down';

const RNFS = require('react-native-fs');

// todo 未完成工作，1、选择相册ios权限未处理，2下载批量，ios未验证，3，图片预览，4、批量下载封装
type ComponentProps = {
  data?: any[];
  disabled?: boolean;
  deleteSubTitle?: string;
  onChange?: (data: FileListType[]) => void;
};

const Component = (props: ComponentProps) => {
  const { data = [], onChange, disabled } = props;
  const [files, setFiles] = useState([...data]);
  const [showModal, setShowModal] = useState(false);

  const handlePress = async () => {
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
        openPhoto();
      } else if (result === RESULTS.DENIED) {
        Alert.alert('需要相册权限', '请前往设置开启相册权限', [
          { text: '取消', style: 'cancel' },
          { text: '去设置', onPress: () => Linking.openSettings() }
        ]);
      }
    } catch (err) {
      console.log(err, 'handlePress');
    }
  };

  const openPhoto = async () => {
    try {
      const res = await chooseImage({
        count: 5 - files.length,
        sizeType: ['compressed'],
        sourceType: ['album']
      });
      if (!res?.tempFiles?.length) {
        return;
      }

      if (5 - files.length - res?.tempFiles?.length < 0) {
        Taro.showToast({
          icon: 'none',
          title: '最多只能上传5张文件',
          duration: 2000
        });
        return;
      }
      uploadFilesList(res.tempFiles, Platform.OS === 'ios' ? 'size' : 'filesize');
    } catch (error: any) {
      console.log(error, 'errorerror');
    }
  };

  /**
   * 检查并申请文件访问权限
   */
  const requestFilePermission = async () => {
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
      console.error('权限检查错误:', err);
      return false;
    }
  };

  /**
   * 带权限检查的文件选择方法
   */
  const pickFilesWithPermission = async (maxFiles: number = 5, fileTypes: any = [DocumentPicker.types.allFiles]) => {
    try {
      // 1. 检查权限
      const hasPermission = await requestFilePermission();
      if (!hasPermission) {
        Alert.alert('需要文件访问权限才能选择文件', '请前往设置开启文件访问权限', [
          { text: '取消', style: 'cancel' },
          { text: '去设置', onPress: () => Linking.openSettings() }
        ]);
        return [];
      }

      // 2. 配置选择器选项
      const options: any = {
        type: fileTypes,
        allowMultiSelection: true
      };

      // 3. 打开文件选择器
      const result = await pick(options);

      if (maxFiles - files.length - result.length < 0) {
        Taro.showToast({
          icon: 'none',
          title: '最多只能上传5张文件',
          duration: 2000
        });
        return [];
      }
      return result;
    } catch (err) {
      console.log(err, 'errerrerr');
      return [];
    }
  };

  const uploadFilesList = async (tempFiles: any[], sizeKey: any = 'size') => {
    // 大小过滤
    const SIZE_10M = 10 * 1024 * 1024; // ios图片本身较大限制10M
    const sizeFilterFiles = tempFiles.filter((item: any) => {
      const size = item[sizeKey];
      return size <= SIZE_10M;
    });
    const isFilterSize = sizeFilterFiles.length !== tempFiles.length;
    const IMAGE_TYPE = /\.(png|jpg|jpeg|heic|bmp|heif|raw|image|gif|webp|pdf|docx|doc)$/i;
    const typeFilterFiles = sizeFilterFiles.filter((item) => {
      return IMAGE_TYPE.test(item.uri);
    });

    const isFilterType = typeFilterFiles.length !== sizeFilterFiles.length;

    if (isFilterSize || isFilterType) {
      let title = '';
      if (isFilterSize && isFilterType) {
        title = '有图片大小超过10M，或者图片类型不支持，未上传';
      } else if (isFilterSize) {
        title = '有图片大小超过10M，未上传';
      } else if (isFilterType) {
        title = '有图片类型不支持，未上传';
      }
      Taro.showToast({
        icon: 'none',
        title,
        duration: 2000
      });
    }
    if (typeFilterFiles.length) {
      const newFiles = [...files];
      Taro.showLoading({
        title: '处理中，请稍后...'
      });
      const uploadPromise: any = typeFilterFiles.map((item: any) => {
        return uploadFile(item.uri, item.fileName);
      });
      const uploadRes = await Promise.all(uploadPromise);

      uploadRes.forEach((item) => {
        if (item?.url) {
          newFiles.push({
            ...item,
            url: item.url
          });
        }
      });
      Taro.hideLoading();
      setFiles([...newFiles]);
    }
  };

  // 文件选择处理
  const selectFiles = async () => {
    try {
      const oldTempFiles: any = await pickFilesWithPermission(5, [types.pdf, types.docx, types.images, types.doc]);
      console.log(oldTempFiles, 'oldTempFilesoldTempFiles');
      if (oldTempFiles.length > 0) {
        const tempFiles = await Promise.all(
          oldTempFiles.map(async (item: any) => {
            const { uri, type } = item;
            item.fileName = item.name;
            if (!uri.startsWith('content://')) return item;
            const destPath = `file://${RNFS.TemporaryDirectoryPath}/${Date.now()}_${Math.random().toString(36).substr(2, 8)}.${type.split('/')[1]}`;
            await RNFS.copyFile(uri, destPath);
            return {
              ...item,
              size: item.size,
              uri: destPath
            };
          })
        );

        uploadFilesList(tempFiles, 'size');
      }
    } catch (error) {
      console.log(error, 'ssss');
    }
  };

  const showActionSheet = (buttonIndex: number) => {
    switch (buttonIndex) {
      case 0:
        {
          // handlePress();
          openPhoto();
        }
        break;
      case 1:
        {
          selectFiles();
        }
        break;
      case 2:
        {
          down();
        }
        break;

      case 3:
        {
          // 打开需要下载 wps
          const uriToOpen = 'file:///data/user/0/com.crm/files/a89cc9e9749f4846ae0401ddf43b404f.pdf';
          viewDocument({ uri: uriToOpen }).catch((error) => {
            console.log(error, 'viewDocumentErr');
          });
        }
        break;

      default:
        break;
    }
  };

  const down = () => {
    const url =
      'https://preuploadv2.viphrm.com/filemanager/preview/?path=288572/202507/a89cc9e9749f4846ae0401ddf43b404f.pdf';
    const fileName = 'a89cc9e9749f4846ae0401ddf43b404f.pdf';
    handleDownload(url, fileName);
  };

  return (
    <>
      <View className='flex flex-col justify-end'>
        {!disabled && (
          <Button style={{ width: Number(pxTransform(200)), marginLeft: 'auto' }} onPress={() => setShowModal(true)}>
            <View className=' flex flex-row  items-center'>
              <Icon name='cloud-upload' style={{ marginRight: Number(pxTransform(10)) }} />
              <Text className=' text-subtitle fs-24'>上传文件</Text>
            </View>
          </Button>
        )}
        <FileList
          {...props}
          data={files}
          onChange={(list: any) => {
            setFiles(list);
            onChange?.(list);
          }}
        />
      </View>
      {showModal && (
        <ModalPopup
          headerText='请选择'
          list={[
            { dataKey: '0', dataValue: '相册' },
            { dataKey: '1', dataValue: '文件' },
            { dataKey: '2', dataValue: '下载' },
            { dataKey: '3', dataValue: '打开pdf' }
          ]}
          onConfirm={(res: any) => {
            showActionSheet(Number(res[0].dataKey));
          }}
          onCancel={() => setShowModal(false)}
        />
      )}
    </>
  );
};

export default Component;
