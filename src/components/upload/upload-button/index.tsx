import { Button, Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import { pxTransform } from '@tarojs/taro';

import FileList from '../file-list';

import styles from './index.module.scss';

{
  /* <UploadButton
  data={[
    { fileName: '名称示例45', fileType: 'jpg', fileUrl: '' },
    { fileName: '名称示例45名称示例45', fileType: 'jpg', fileUrl: '' }
  ]}
/>; */
}
type ComponentProps = {
  data?: any[];
};

const Component = (props: ComponentProps) => {
  return (
    <View className='flex flex-col justify-end'>
      <Button style={{ width: Number(pxTransform(200)), marginLeft: 'auto' }}>
        <View className=' flex flex-row  items-center'>
          <Icon name='cloud-upload' style={{ marginRight: Number(pxTransform(10)) }} />
          <Text className=' text-subtitle fs-24'>上传文件</Text>
        </View>
      </Button>
      <FileList data={props.data} />
    </View>
  );
};

export default Component;
