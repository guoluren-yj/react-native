import { mergeTheme } from '@/theme';
import { Button, Icon, Modal } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import { pxTransform } from '@tarojs/taro';
import { useRef, useState } from 'react';

import styles from './index.module.scss';

const ThemeColor = mergeTheme.colorBrand6;

type ComponentProps = {
  data?: any[];
  disabled?: boolean;
  deleteSubTitle?: string;
};

const Component = (props: ComponentProps) => {
  const { data = [], disabled, deleteSubTitle } = props;
  const [visible, setVisible] = useState(false);
  const [currentData, setCurrentData] = useState(data);
  const currentIndex = useRef(0);
  const onDelete = (index: number) => {
    setCurrentData(currentData.filter((item, idenx) => idenx !== index));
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
              <View className='flex flex-row items-center justify-between'>
                <Text className=' text-subtitle fs-24 ' numberOfLines={1} style={{ color: ThemeColor }}>
                  {item.fileName}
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
