import { Button, Form, Icon, Input } from '@ant-design/react-native';
import { ScrollView, View } from '@tarojs/components';
import Taro, { useDidShow, useRouter } from '@tarojs/taro';
import { useDebounceFn } from 'ahooks';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Platform } from 'react-native';
import { useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { mergeTheme } from '@/theme';
import { iconSize } from '@/utils/const';
import { getExtFromPathParam, pxTransformNumber } from '@/utils/tools';
import { getData, resetData, setData } from '@/utils/transform';

import { activeTenantCustome, queryCustomerContacts } from '@/services/client';

import UploadAvatarCard from './card-upload';
import UploadAvatarCardCompany from './card-upload-company';

import styles from './index.module.scss';

type PageProps = {
  id: any;
  type: any;
};

const Page = (props: PageProps) => {
  const { t } = useTranslation(['client', 'common']);
  const pageRouter = useRouter<PageProps>();
  const { id, type } = pageRouter.params;

  const isCompany = type === '382'; // 382为企业

  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const [form] = Form.useForm();
  const personRef = useRef<any>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const onSubmit = async () => {
    const values = await form.validateFields();
    if (isCompany) {
      if (!values.uploadAvatarCard.idCard) {
        Taro.showToast({
          title: t('client.activateCustomerPersonage.uploadBusinessLicense'),
          icon: 'none',
          mask: true,
          duration: 1500
        });
        return;
      }
    } else {
      if (!values.uploadAvatarCard.idNational || !values.uploadAvatarCard.idCard) {
        Taro.showToast({
          title: t('client.activateCustomerPersonage.uploadIdCard'),
          icon: 'none',
          mask: true,
          duration: 1500
        });
        return;
      }
    }
    const params = {
      tenantCustomerId: id,
      name: personRef.current?.name,
      phone: personRef.current?.phone,
      cardNo: values.cardNo,
      businessLicenseCode: values.businessLicenseCode,
      attachments: [
        {
          fileName: values.uploadAvatarCard.idCard?.fileName,
          fileUrl: values.uploadAvatarCard.idCard?.url,
          fileTypeDesc: getExtFromPathParam(values.uploadAvatarCard.idCard?.url)
        },
        !isCompany
          ? {
              fileName: values.uploadAvatarCard.idNational?.fileName,
              fileUrl: values.uploadAvatarCard.idNational?.url,
              fileTypeDesc: getExtFromPathParam(values.uploadAvatarCard.idNational?.url)
            }
          : null
      ].filter((item: any) => item)
    };
    await activeTenantCustome(params);

    Taro.showToast({
      title: t('client.activateCustomerPersonage.success'),
      icon: 'none',
      duration: 1500,
      mask: true
    });
    setTimeout(() => {
      Taro.navigateBack();
    }, 1500);
  };

  const { run } = useDebounceFn(onSubmit, {
    wait: 200
  });

  useDidShow(() => {
    const newValues = getData('selectValue');
    if (newValues?.selectPageData?.name === 'person') {
      form.setFieldValue('person', newValues.selectList[0].dataValue);
      personRef.current = {
        name: newValues.selectList[0]?.dataValue,
        phone: newValues.selectList[0]?.phone
      };
      resetData('selectValue');
    }
  });

  useEffect(() => {
    getContactList();
  }, []);

  useEffect(() => {
    Taro.setNavigationBarTitle({
      title: t('client:client.activateCustomerPersonage.title')
    });
  }, []);

  const getContactList = async () => {
    try {
      const res = await queryCustomerContacts({
        id
      });
      const person = res.data?.records?.find((item: any) => {
        return item.isPrimary == 1;
      });
      if (person) {
        personRef.current = {
          name: person?.name,
          phone: person?.phone
        };
        form.setFieldValue('person', person.name);
      }
    } catch (error) {}
  };

  return (
    <View className={`${styles['page']}`}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={pxTransformNumber(100)}
        style={{ flex: 1 }}
      >
        <View className={styles['page__scroll']} style={{ flex: 1 }}>
          <ScrollView style={{ height: '100%' }}>
            <Form
              form={form}
              layout='horizontal'
              initialValues={{
                person: ''
              }}
            >
              <Form.Item
                label={t('client.activateCustomerPersonage.person')}
                name='person'
                wrapperStyle={{ alignItems: 'flex-end' }}
                rules={[{ required: true, message: t('client.activateCustomerPersonage.personPlaceholder') }]}
                styles={{
                  error: {
                    textAlign: 'right'
                  }
                }}
                onPress={() => {
                  setData('selectPageData', {
                    defaultValue: [],
                    mode: 'single',
                    title: t('common:navigatorTopText.seletePerson'),
                    url: '/tenantContacts/queryCustomerContacts',
                    params: {
                      id
                    },
                    pageUrl: '/pages/common/select-personnel/index',
                    name: 'person'
                  });
                  Taro.navigateTo({
                    url: '/pages/common/select-personnel/index'
                  });
                }}
              >
                <Input
                  type='number'
                  disabled
                  placeholder={t('client.activateCustomerPersonage.personSelect')}
                  textAlign='right'
                  suffix={<Icon name='right' color={mergeTheme.border_color_base} size={iconSize} />}
                />
              </Form.Item>
              {!isCompany ? (
                <>
                  <Form.Item
                    label={t('client.activateCustomerPersonage.uploadAvatarCard')}
                    name='uploadAvatarCard'
                    rules={[{ required: true, message: t('client.activateCustomerPersonage.cardNoRequired') }]}
                    layout='vertical'
                    styles={{
                      error: {
                        textAlign: 'right'
                      }
                    }}
                  >
                    <UploadAvatarCard />
                  </Form.Item>
                  <Form.Item
                    label={t('client.activateCustomerPersonage.cardNo')}
                    name='cardNo'
                    styles={{
                      error: {
                        textAlign: 'right'
                      }
                    }}
                    rules={[
                      { required: true, message: t('client.activateCustomerPersonage.cardNoPlaceholder') },
                      {
                        pattern: /^[1-9]\d{5}(18|19|20)\d{2}((0[1-9])|(1[0-2]))(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$/,
                        message: t('client.activateCustomerPersonage.cardNoFormatError')
                      }
                    ]}
                  >
                    <Input
                      placeholder={t('client.activateCustomerPersonage.cardNoInputPlaceholder')}
                      textAlign='right'
                    />
                  </Form.Item>
                </>
              ) : (
                <>
                  <Form.Item
                    label={t('client.activateCustomerPersonage.uploadAvatarCardCompany')}
                    name='uploadAvatarCard'
                    styles={{
                      error: {
                        textAlign: 'right'
                      }
                    }}
                    rules={[
                      {
                        required: true,
                        message: t('client.activateCustomerPersonage.uploadAvatarCardCompanyPlaceholder')
                      }
                    ]}
                    layout='vertical'
                  >
                    <UploadAvatarCardCompany />
                  </Form.Item>
                  <Form.Item
                    label={t('client.activateCustomerPersonage.businessLicenseCode')}
                    name='businessLicenseCode'
                    wrapperStyle={{ alignItems: 'flex-end' }}
                    styles={{
                      error: {
                        textAlign: 'right'
                      }
                    }}
                    rules={[
                      { required: true, message: t('client.activateCustomerPersonage.businessLicenseCodeFormatError') },
                      {
                        pattern: /^(([0-9A-Za-z]{15})|([0-9A-Za-z]{18})|([0-9A-Za-z]{20}))$/,
                        message: t('client.activateCustomerPersonage.businessLicenseCodeInputPlaceholder')
                      }
                    ]}
                  >
                    <Input
                      placeholder={t('client.activateCustomerPersonage.businessLicenseCodePlaceholder')}
                      textAlign='right'
                    />
                  </Form.Item>
                </>
              )}
            </Form>
            <View style={{ height: 250 }} />
          </ScrollView>
        </View>
        <View className={styles['page__bottom']}>
          <Button
            type='primary'
            style={{
              borderRadius: 32,
              width: '100%'
            }}
            onPress={run}
          >
            {t('common:button.confirm')}
          </Button>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};
export default Page;
