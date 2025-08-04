import { Button, Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import usePropsValue from '@/utils/hooks/use-props-value';
import { pxTransformNumber } from '@/utils/tools';

import FileList from '../file-list';
import SelectPhotoModal from '../select-photo';

type ComponentProps = {
  max?: number;
  isFile?: boolean; // 是否选择文件
  value?: any[];
  disabled?: boolean;
  deleteSubTitle?: string;
  onChange?: (value: any[]) => void;
};

const Component = (props: ComponentProps) => {
  const { t } = useTranslation(['components', 'common']);

  const { onChange, disabled, max = 1, isFile } = props;
  const [value, setValue] = usePropsValue({
    value: props.value || [],
    defaultValue: props.value || []
  });
  const [showModal, setShowModal] = useState(false);
  const [curentList, setCurentList] = useState<any>([]);
  useEffect(() => {
    if (value && value.length > 0) {
      setCurentList(
        value.map((item) => {
          return {
            name: item.fileName || item.name,
            url: item.fileUrl || item.url
          };
        })
      );
    }
  }, [value]);

  return (
    <>
      <View className='flex flex-col justify-end'>
        {!disabled && (
          <Button
            style={{ width: pxTransformNumber(240), height: pxTransformNumber(60), marginLeft: 'auto' }}
            onPress={() => {
              if (max - curentList.length <= 0) {
                Taro.showToast({
                  title: `${t('components:upload.uploadButton.message.title')}${max}${t('components:upload.uploadButton.message.title1')}`,
                  icon: 'none'
                });
                return;
              }
              setShowModal(true);
            }}
          >
            <View className=' flex flex-row  items-center'>
              <Icon name='cloud-upload' style={{ marginRight: pxTransformNumber(10) }} />
              <Text className=' text-subtitle fs-24'>{t('components:upload.uploadButton.title')}</Text>
            </View>
          </Button>
        )}
        <FileList
          {...props}
          data={curentList}
          onChange={(list: any) => {
            setCurentList(list);
            onChange?.(list);
          }}
        />
      </View>

      {showModal && (
        <SelectPhotoModal
          max={max - curentList.length}
          isFile={isFile}
          onCancel={() => {
            setShowModal(false);
          }}
          onChange={(list: any) => {
            const newList = curentList.concat(list);
            setCurentList(newList);
            onChange?.(newList);
          }}
        />
      )}
    </>
  );
};

export default Component;
