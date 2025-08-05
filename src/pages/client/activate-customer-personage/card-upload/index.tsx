import { Image, Text, View } from '@tarojs/components';
import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { pxTransformNumber } from '@/utils/tools';

import CardIcon from '@/components/card-icon';
import SelectPhotoModal from '@/components/upload/select-photo';

import CardGive from '@/assets/images/client/card-give.png';
import CardIdCard5 from '@/assets/images/client/card-id-card-5.png';
import CardIdCard6 from '@/assets/images/client/card-id-card-6.png';
import CardIdCard7 from '@/assets/images/client/card-id-card-7.png';
import CardIdCard8 from '@/assets/images/client/card-id-card-8.png';
import CardNational from '@/assets/images/client/card-national.png';
import CardPortrait from '@/assets/images/client/card-portrait.png';
import photo from '@/assets/images/client/photo.png';

import styles from './index.module.scss';

type Props = {
  onChange?: (params: any) => void;
};
const UploadAvatarCard = (props: Props) => {
  const { t } = useTranslation(['client', 'common']);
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
              className={`${styles['page-card__id-card']} flex flex-row items-center justify-between mt-20 rounded-16`}
              onClick={() => {
                chooseImage('idCard');
              }}
            >
              <View className={`${styles['page-card__header']}`}>
                <Text className={`${styles['page-card__text']} text-title`}>
                  {t('client.activateCustomerPersonage.uploadPortrait')}
                </Text>
                <Text className='mt-10'>{t('client.activateCustomerPersonage.uploadPortraitPlaceholder')}</Text>
              </View>
              <View className='flex flex-row items-center justify-center'>
                <View
                  style={{
                    position: 'absolute',
                    zIndex: 999
                  }}
                >
                  <CardIcon>
                    <Image src={photo} style={{ width: pxTransformNumber(32), height: pxTransformNumber(32) }} />
                  </CardIcon>
                </View>
                <Image
                  className='rounded-16'
                  src={CardPortrait}
                  style={{ width: pxTransformNumber(250), height: pxTransformNumber(176) }}
                />
              </View>
            </View>
          ) : (
            <View
              className='mt-20 rounded-16'
              onClick={() => {
                chooseImage('idCard');
              }}
            >
              <Image
                className='rounded-16'
                src={values.idCard?.url}
                style={{ width: pxTransformNumber(686), height: pxTransformNumber(376) }}
              />
              <View className={`${styles['page-card__portrait']}`}>
                {t('client.activateCustomerPersonage.clickReUpload')}
              </View>
            </View>
          )}
          {/* 反面 */}
          {!values.idNational?.url ? (
            <View
              className={`${styles['page-card__id-card']} flex flex-row items-center justify-between mt-10 rounded-16`}
              onClick={() => {
                chooseImage('idNational');
              }}
            >
              <View className={`${styles['page-card__header']}`}>
                <Text className={`${styles['page-card__text']} text-title`}>
                  {t('client.activateCustomerPersonage.uploadNational')}
                </Text>
                <Text className='mt-10'>{t('client.activateCustomerPersonage.uploadNationalPlaceholder')}</Text>
              </View>

              <View className='flex flex-row items-center justify-center'>
                <View
                  style={{
                    position: 'absolute',
                    zIndex: 999
                  }}
                >
                  <CardIcon>
                    <Image src={photo} style={{ width: pxTransformNumber(32), height: pxTransformNumber(32) }} />
                  </CardIcon>
                </View>
                <Image
                  className='rounded-16'
                  src={CardNational}
                  style={{ width: pxTransformNumber(250), height: pxTransformNumber(176) }}
                />
              </View>
            </View>
          ) : (
            <View
              className='mt-20 rounded-16'
              onClick={() => {
                chooseImage('idNational');
              }}
            >
              <Image
                className='rounded-16'
                src={values.idNational?.url}
                style={{ width: pxTransformNumber(686), height: pxTransformNumber(376) }}
              />
              <View className={`${styles['page-card__portrait']}`}>
                {t('client.activateCustomerPersonage.clickReUpload')}
              </View>
            </View>
          )}
        </View>
        <View className='mt-20'>
          <Text className='mb-10'>{t('client.activateCustomerPersonage.warmPrompt')}</Text>
          <Text className='text-hint'>{t('client.activateCustomerPersonage.uploadIdCardPlaceholder')}</Text>
          <View className='flex flex-row items-center justify-between'>
            {[
              {
                text: t('client.activateCustomerPersonage.standard'),
                src: CardIdCard5
              },
              {
                text: t('client.activateCustomerPersonage.borderMissing'),
                src: CardIdCard6
              },
              {
                text: t('client.activateCustomerPersonage.photoBlur'),
                src: CardIdCard7
              },
              {
                text: t('client.activateCustomerPersonage.other'),
                src: CardIdCard8
              }
            ].map((item) => (
              <View key={item.text} className='flex flex-col items-center justify-center'>
                <Image
                  src={item.src}
                  style={{ width: pxTransformNumber(140), height: pxTransformNumber(130) }}
                  className='mt-20'
                />
                <Text className='mt-10 mb-20'>{item.text}</Text>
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
        />
      )}
    </View>
  );
};

export default UploadAvatarCard;
