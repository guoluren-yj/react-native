import { mergeTheme } from '@/theme';
import { Button, Form, Icon, Input } from '@ant-design/react-native';
import { ScrollView, Text, View } from '@tarojs/components';
import { useState } from 'react';

import UploadAvatarCard from './card-upload';

import styles from './index.module.scss';

const EditPhone = () => {
  const [form] = Form.useForm();

  const onSubmit = () => {
    form.submit();
  };

  return (
    <View className='page-container'>
      <ScrollView>
        <Form
          form={form}
          layout='horizontal'
          initialValues={{
            phoneNumber: ''
          }}
        >
          <Form.Item
            label='客户管理员身份'
            name='phoneNumber'
            rules={[{ required: true, message: '客户管理员身份不能为空' }]}
          >
            <Input type='number' placeholder='请输入登录密码' textAlign='right' />
          </Form.Item>
          <Form.Item
            label='请上传客户身份证'
            name='phoneNumber'
            rules={[{ required: true, message: '客户管理员身份不能为空' }]}
            layout='vertical'
          >
            <UploadAvatarCard />
          </Form.Item>
          <Form.Item
            label='身份证号码'
            name='phoneNumber'
            rules={[{ required: true, message: '客户管理员身份不能为空' }]}
          >
            <Input type='number' placeholder='请输入登录密码' textAlign='right' />
          </Form.Item>
        </Form>
      </ScrollView>
      <View className={styles['page-bottom']}>
        <Button
          type='primary'
          style={{
            borderRadius: 32
          }}
          onPress={onSubmit}
        >
          确定
        </Button>
      </View>
    </View>
  );
};
export default EditPhone;
