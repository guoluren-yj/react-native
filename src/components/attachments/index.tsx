import { Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';

import { mergeTheme } from '@/theme/index';
import { getExtFromPathParam, goPreview } from '@/utils/tools';

import styles from './index.module.scss';

export default (props: { data: any }) => {
  const getFileIcon = (fileType: string) => {
    const fileIcon: any = {
      jpg: 'file-image',
      jpeg: 'file-image',
      png: 'file-image',
      pdf: 'file-pdf',
      doc: 'file-word'
    };
    return fileIcon[fileType] ?? 'file';
  };

  return (
    <View className={`${styles['component']}`}>
      {props.data?.map((item: any) => {
        return (
          <View
            className={`${styles['component__file-item']} flex flex-row items-center border-outline rounded ${props.data?.length > 1 ? 'mt-10 mb-10' : ''}`}
            style={{ borderColor: mergeTheme.colorBrand6 }}
            key={item.url}
            onClick={() => {
              goPreview(item);
            }}
          >
            <Icon
              className='mr-10'
              name={getFileIcon(getExtFromPathParam(item.fileUrl))}
              size='xs'
              color={mergeTheme.colorBrand6}
            />
            <Text className='text-tip text-link' numberOfLines={1}>
              {item?.fileName}
            </Text>
          </View>
        );
      })}
    </View>
  );
};
