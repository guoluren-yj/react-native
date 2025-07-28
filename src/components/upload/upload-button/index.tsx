import { Button, Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { pxTransform } from '@tarojs/taro';
import { useState } from 'react';

import FileList from '../file-list';
import SelectPhotoModal from '../select-photo';

// todo 未完成工作，1、选择相册ios权限未处理，2下载批量，ios未验证，3，图片预览，4、批量下载封装
type ComponentProps = {
  max: number;
  isFile?: boolean; // 是否选择文件
  value?: any[];
  disabled?: boolean;
  deleteSubTitle?: string;
  onChange?: (value: any[]) => void;
};

const Component = (props: ComponentProps) => {
  const { value = [], onChange, disabled, max, isFile } = props;
  const [files, setFiles] = useState([...value]);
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
          max={max}
          isFile={isFile}
          onCancel={() => {
            setShowModal(false);
          }}
          onChange={(list: any) => {
            setFiles(list);
            onChange?.(list);
          }}
        />
      )}
    </>
  );
};

export default Component;
