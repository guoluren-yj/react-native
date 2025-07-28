import { Button, Form, Icon, Input } from '@ant-design/react-native';
import { ScrollView, Text, View } from '@tarojs/components';
import { useState } from 'react';

import { mergeTheme } from '@/theme';

import styles from './index.module.scss';

const EditPhone = () => {
  const [form] = Form.useForm();

  const onSubmit = () => {
    form.submit();
  };

  return (
    <View className='page-container'>
      <Text className={`${styles['page-top']} text-title`}>修改手机号</Text>
      <ScrollView>
        <Form
          form={form}
          layout='horizontal'
          initialValues={{
            phoneNumber: '1222222222'
          }}
        >
          <Form.Item label='当前手机号' name='phoneNumber'>
            <Input type='number' placeholder='请输入登录密码' textAlign='right' />
          </Form.Item>
          <Form.Item name='phone' rules={[{ required: true, message: '登录密码不能为空' }]}>
            <Input type='number' placeholder='请输入登录密码' />
          </Form.Item>
          <Form.Item name='phone1' rules={[{ required: true, message: '新手机号不能为空' }]}>
            <Input type='number' placeholder='请输入新手机号' />
          </Form.Item>
          <Form.Item
            name='phone3'
            rules={[{ required: true, message: '短信验证码不能为空' }]}
            extra={<Button onPress={onSubmit}>获取验证码</Button>}
          >
            <Input type='number' placeholder='请输入短信验证码' />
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
