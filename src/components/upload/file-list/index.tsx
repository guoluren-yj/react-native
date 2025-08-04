import { Button, Icon, Modal } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { mergeTheme } from '@/theme';
import { getExtFromPathParam, goPreview, pxTransformNumber } from '@/utils/tools';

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
  const { t } = useTranslation(['components', 'common']);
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

  /** 预览 */
  const handlePreview = (row: FileListType) => {
    goPreview({
      fileUrl: row.url,
      fileName: row.name
    });
  };

  const footerButtons = [
    { text: t('common:button.cancel'), onPress: () => setVisible(false) },
    {
      text: t('common:button.confirm'),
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
                marginTop: pxTransformNumber(24),
                borderRadius: pxTransformNumber(38),
                height: pxTransformNumber(50),
                borderColor: ThemeColor
              }}
            >
              <View className='flex flex-row items-center'>
                <Text
                  className={`text-subtitle fs-24 ${!disabled && styles['component-title']}`}
                  numberOfLines={1}
                  style={{ color: ThemeColor }}
                  onClick={() => handlePreview(item)}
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
        title={t('common:message.deleteConfirmation')}
        transparent
        visible={visible}
        footer={footerButtons}
      >
        <Text className=' text-subtitle mt-32 text-center'>
          {deleteSubTitle || t('common:message.deleteConfirmationSubTitle')}
        </Text>
      </Modal>
    </View>
  );
};

export default Component;
