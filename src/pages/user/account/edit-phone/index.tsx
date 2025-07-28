import { Button, Form, Icon, Input } from '@ant-design/react-native';
import { Image, ScrollView, Text, View } from '@tarojs/components';
import { useState } from 'react';
import { shallowEqual, useSelector } from 'react-redux';

import { mergeTheme } from '@/theme';

import EyeNoIcon from '@/assets/images/user/eye_no.png';
import EyeYesIcon from '@/assets/images/user/eye_yes.png';

import styles from './index.module.scss';

const mapStateToProps = ({ user, home }: any) => ({
  user: user
});
const EditPhone = () => {
  const { user } = useSelector(mapStateToProps, shallowEqual);
  const [isShow, setIsShow] = useState(false);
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
            phoneNumber: user.userInfo.loginAccount
          }}
        >
          <Form.Item label='当前手机号' name='phoneNumber'>
            <Input type='number' placeholder='请输入登录密码' textAlign='right' />
          </Form.Item>
          <Form.Item
            name='phone'
            rules={[{ required: true, message: '登录密码不能为空' }]}
            extra={
              <Button
                onPress={() => {
                  console.log('111');
                  setIsShow(!isShow);
                }}
              >
                <View className={`${styles['page-eye-box']}`}>
                  <Image src={!isShow ? EyeYesIcon : EyeNoIcon} className={`${styles['page-eye-box-bt']}`} />
                </View>
              </Button>
            }
          >
            <Input type={isShow ? 'text' : 'password'} placeholder='请输入登录密码' />
          </Form.Item>
          <Form.Item name='phone1' rules={[{ required: true, message: '新手机号不能为空' }]}>
            <Input type='number' placeholder='请输入新手机号' />
          </Form.Item>
          <Form.Item
            name='phone3'
            rules={[{ required: true, message: '短信验证码不能为空' }]}
            extra={
              <Button
                onPress={() => {
                  console.log('11222');
                }}
              >
                获取验证码
              </Button>
            }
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
