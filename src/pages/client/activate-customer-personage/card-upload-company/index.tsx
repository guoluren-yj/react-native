import { Image, Text, View } from '@tarojs/components';
import React, { useRef, useState } from 'react';

import { pxTransformNumber } from '@/utils/tools';

import CardIcon from '@/components/card-icon';
import SelectPhotoModal from '@/components/upload/select-photo';

import CardGive from '@/assets/images/client/card-license2.png';
import CardPortrait from '@/assets/images/client/card-license.png';
import photo from '@/assets/images/client/photo.png';

import styles from './index.module.scss';

type Props = {
  onChange?: (params: any) => void;
};
const UploadAvatarCard = (props: Props) => {
  const { onChange } = props;
  const [showModal, setShowModal] = useState(false);
  const [values, setValues] = useState<any>({
    idCard: '',
    idNational: ''
  });
  const chooseTypeRef = useRef<any>(null);

  const chooseImage = (type: 'idCard' | 'idNational') => {
    setShowModal(true);
    chooseTypeRef.current = type;
  };

  return (
    <View>
      <View className={`${styles['page-card']}`}>
        <View className={`${styles['page-card__container']}`}>
          {/* 正面 */}
          {!values.idCard?.url ? (
            <View
              className={`${styles['page-card__id-card']} flex flex-row items-center justify-center mt-20`}
              onClick={() => {
                chooseImage('idCard');
              }}
            >
              <View
                style={{
                  position: 'absolute',
                  zIndex: 999
                }}
              >
                <CardIcon>
                  <Image src={photo} style={{ width: pxTransformNumber(64), height: pxTransformNumber(64) }} />
                </CardIcon>
              </View>
              <Image src={CardPortrait} style={{ width: pxTransformNumber(446), height: pxTransformNumber(300) }} />
            </View>
          ) : (
            <View
              className='mt-20'
              onClick={() => {
                chooseImage('idCard');
              }}
            >
              <Image
                src={values.idCard?.url}
                style={{ width: pxTransformNumber(686), height: pxTransformNumber(376) }}
              />
              <View className={`${styles['page-card__portrait']}`}>点击重新上传</View>
            </View>
          )}
        </View>
        <View>
          <Text>温馨提示：</Text>
          <Text className='text-hint'>
            请确保证件边框完整，字体清晰，亮度均匀；支持jpg、jpeg、bmp、png图片格式，大小5M内
          </Text>
          <Image
            src={CardGive}
            style={{ width: pxTransformNumber(670), height: pxTransformNumber(174) }}
            className='mt-20'
          />
        </View>
      </View>
      {showModal && (
        <SelectPhotoModal
          max={1}
          onCancel={() => {
            setShowModal(false);
          }}
          onChange={(list: any) => {
            const params = {
              ...values,
              [chooseTypeRef.current]: {
                url: list[0].url,
                fileName: list[0].name,
                type: 10
              }
            };
            setValues(params);
            onChange?.(params);
          }}
          isFile
        />
      )}
    </View>
  );
};

export default UploadAvatarCard;
