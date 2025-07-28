import { Button, Icon, Modal } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import { pxTransform } from '@tarojs/taro';
import { useEffect, useRef, useState } from 'react';

import { mergeTheme } from '@/theme';

import styles from './index.module.scss';

const ThemeColor = mergeTheme.colorBrand6;

export type FileListType = {
  name: string;
  url: string;
  [key: string]: any;
};

type ComponentProps = {
  data?: FileListType[];
  disabled?: boolean;
  deleteSubTitle?: string;
  onChange: (data: FileListType[]) => void;
};

const Component = (props: ComponentProps) => {
  const { data = [], disabled, deleteSubTitle, onChange } = props;
  const [visible, setVisible] = useState(false);
  const [currentData, setCurrentData] = useState(data);
  const currentIndex = useRef(0);

  useEffect(() => {
    setCurrentData(data);
  }, [data]);

  const onDelete = (index: number) => {
    setVisible(false);
    const newData = currentData.filter((item, idenx) => idenx !== index);
    setCurrentData(newData);
    onChange(newData);
  };

  const footerButtons = [
    { text: '取消', onPress: () => setVisible(false) },
    {
      text: '确定',
      onPress: () => {
        onDelete(currentIndex.current);
      }
    }
  ];

  return (
    <View className='flex flex-col'>
      {currentData.length > 0 &&
        currentData.map((item, idenx) => {
          return (
            <Button
              key={idenx}
              style={{
                marginLeft: 'auto',
                marginTop: Number(pxTransform(24)),
                borderRadius: Number(pxTransform(38)),
                height: Number(pxTransform(50)),
                borderColor: ThemeColor
              }}
            >
              <View className='flex flex-row items-center '>
                <Text
                  className={`text-subtitle fs-24 ${!disabled && styles['component-title']}`}
                  numberOfLines={1}
                  style={{ color: ThemeColor }}
                >
                  {item.name || item.fileName}
                </Text>
                {!disabled && (
                  <View
                    className={styles['component-delete']}
                    onClick={() => {
                      setVisible(true);
                      currentIndex.current = idenx;
                    }}
                  >
                    <Icon name='delete' color={ThemeColor} />
                  </View>
                )}
              </View>
            </Button>
          );
        })}
      <Modal
        styles={{
          header: {
            color: '#000',
            fontWeight: 'bold'
          }
        }}
        title='删除确认'
        transparent
        visible={visible}
        footer={footerButtons}
      >
        <Text className=' text-subtitle mt-32 text-center'>{deleteSubTitle || '确定删除吗？'}</Text>
      </Modal>
    </View>
  );
};

export default Component;
