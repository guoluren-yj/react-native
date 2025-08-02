import { Image, Text, View } from '@tarojs/components';
import React, { useRef, useState } from 'react';

import { pxTransformNumber } from '@/utils/tools';

import CardIcon from '@/components/card-icon';
import SelectPhotoModal from '@/components/upload/select-photo';

import CardIdCard1 from '@/assets/images/client/card-id-card-1.png';
import CardIdCard2 from '@/assets/images/client/card-id-card-2.png';
import CardIdCard3 from '@/assets/images/client/card-id-card-3.png';
import CardIdCard4 from '@/assets/images/client/card-id-card-4.png';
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
          <View className='flex flex-row items-center justify-between'>
            {[
              {
                text: '标准',
                src: CardIdCard1
              },
              {
                text: '边框缺失',
                src: CardIdCard2
              },
              {
                text: '照片模糊',
                src: CardIdCard3
              },
              {
                text: '闪光强烈',
                src: CardIdCard4
              }
            ].map((item) => (
              <View key={item.text} className='flex flex-col items-center justify-center'>
                <Image
                  src={item.src}
                  style={{ width: pxTransformNumber(140), height: pxTransformNumber(130) }}
                  className='mt-20'
                />
                <Text className='mt-10'>{item.text}</Text>
              </View>
            ))}
          </View>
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
