import { Button, Form, Icon, Input } from '@ant-design/react-native';
import { ScrollView, View } from '@tarojs/components';
import Taro, { useDidShow, useRouter } from '@tarojs/taro';
import { useDebounceFn } from 'ahooks';
import { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { mergeTheme } from '@/theme';
import { iconSize } from '@/utils/const';
import { camelToSnake, getExtFromPathParam, getTextByDict, pxTransformNumber, snakeToCamel } from '@/utils/tools';
import { getData, resetData, setData } from '@/utils/transform';

import { activeTenantCustome, queryCustomerContacts } from '@/services/client';

import ModalPopupSelect from '@/components/modal-popup-select';

import UploadAvatarCard from './card-upload';
import UploadAvatarCardCompany from './card-upload-company';

import styles from './index.module.scss';

type PageProps = {
  id: any;
  type: any;
};

const Page = (props: PageProps) => {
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
          title: '请上传营业执照',
          icon: 'none',
          mask: true,
          duration: 1500
        });
        return;
      }
    } else {
      if (!values.uploadAvatarCard.idNational || !values.uploadAvatarCard.idCard) {
        Taro.showToast({
          title: '请上传身份证正反面',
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
      title: '启动客户成功',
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
      <KeyboardAvoidingView behavior='padding' keyboardVerticalOffset={pxTransformNumber(100)}>
        <View className={styles['page__scroll']}>
          <ScrollView style={{ height: '100%' }}>
            <Form
              form={form}
              layout='horizontal'
              initialValues={{
                person: ''
              }}
            >
              <Form.Item
                label='客户管理员信息'
                name='person'
                wrapperStyle={{ alignItems: 'flex-end' }}
                rules={[{ required: true, message: '客户管理员信息不能为空' }]}
                onPress={() => {
                  setData('selectPageData', {
                    defaultValue: [],
                    mode: 'single',
                    title: '选择人员',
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
                  placeholder='请选择客户管理员信息'
                  textAlign='right'
                  suffix={<Icon name='right' color={mergeTheme.border_color_base} size={iconSize} />}
                />
              </Form.Item>
              {!isCompany ? (
                <>
                  <Form.Item
                    label='请上传客户身份证'
                    name='uploadAvatarCard'
                    wrapperStyle={{ alignItems: 'flex-end' }}
                    rules={[{ required: true, message: '请上传客户身份证' }]}
                    layout='vertical'
                  >
                    <UploadAvatarCard />
                  </Form.Item>
                  <Form.Item
                    label='身份证号码'
                    name='cardNo'
                    wrapperStyle={{ alignItems: 'flex-end' }}
                    rules={[
                      { required: true, message: '身份证号码不能为空' },
                      {
                        pattern: /^[1-9]\d{5}(18|19|20)\d{2}((0[1-9])|(1[0-2]))(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$/,
                        message: '身份证号码格式错误'
                      }
                    ]}
                  >
                    <Input type='number' placeholder='请输入身份证号码' textAlign='right' />
                  </Form.Item>
                </>
              ) : (
                <>
                  <Form.Item
                    label='请上传企业营业执照'
                    name='uploadAvatarCard'
                    wrapperStyle={{ alignItems: 'flex-end' }}
                    rules={[{ required: true, message: '请上传企业营业执照' }]}
                    layout='vertical'
                  >
                    <UploadAvatarCardCompany />
                  </Form.Item>
                  <Form.Item
                    label='统一社会信用代码'
                    name='businessLicenseCode'
                    wrapperStyle={{ alignItems: 'flex-end' }}
                    rules={[
                      { required: true, message: '统一社会信用代码不能为空' },
                      {
                        pattern: /^[0-9A-HJ-NP-Za-hj-np-z]{18}$/,
                        message: '请输入18位社会信用代码'
                      }
                    ]}
                  >
                    <Input placeholder='请输入统一社会信用代码' textAlign='right' />
                  </Form.Item>
                </>
              )}
            </Form>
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
            确定
          </Button>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};
export default Page;
