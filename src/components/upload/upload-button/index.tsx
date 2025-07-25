import { Button, Icon } from '@ant-design/react-native';
import DocumentPicker, { pick, types } from '@react-native-documents/picker';
import { viewDocument } from '@react-native-documents/viewer';
import { Text, View } from '@tarojs/components';
import Taro, { chooseImage, pxTransform } from '@tarojs/taro';
import { useState } from 'react';
import { Alert, Linking, Platform } from 'react-native';
import { PERMISSIONS, RESULTS, check, request } from 'react-native-permissions';

import { uploadFile } from '@/utils/uploadFile';

import FileList, { FileListType } from '../file-list';
import SelectPhotoModal from '../select-photo';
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
        <SelectPhotoModal
          max={5}
          onCancel={() => {
            setShowModal(false);
          }}
          onChange={(list: any) => {
            setFiles(list);
            onChange?.(list);
          }}
          isFile
        />
      )}
    </>
  );
};

export default Component;
