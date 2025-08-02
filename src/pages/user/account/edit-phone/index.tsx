import { Button, Form, Icon, Input } from '@ant-design/react-native';
import { Image, ScrollView, Text, View } from '@tarojs/components';
import Taro, { pxTransform } from '@tarojs/taro';
import { useState } from 'react';
import { shallowEqual, useSelector } from 'react-redux';

import { mergeTheme } from '@/theme';
import { clearLoginCache, goLogin } from '@/utils/hooks/use-login/helper';
import fetchApi from '@/utils/http';
import { PHONE } from '@/utils/validate';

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
  const [countdown, setCountdown] = useState(0);

  const onSubmit = async () => {
    try {
      Taro.showLoading({
        title: '修改中...'
      });
      const values = await form.validateFields();
      const res = await fetchApi(
        'POST',
        `/auth/updateAccount`,
        {
          ...values
        },
        {
          customHost: 'Recruit',
          customService: 'MossRecruit'
        }
      );
      if (res.result === 0) {
        Taro.showToast({
          title: '修改成功',
          icon: 'none',
          duration: 1500
        });
        setTimeout(() => {
          goLogin();
          clearLoginCache();
        }, 1000);
      }
    } catch (error) {
    } finally {
      Taro.hideLoading();
    }
  };

  /**发送验证码 */
  const senValidMessage = async (callback: any) => {
    const { userName } = form.getFieldsValue();
    try {
      if (!PHONE.test(userName)) {
        Taro.showToast({
          title: '请输入正确的手机号',
          icon: 'error'
        });
        return;
      }
      const res = await fetchApi('GET', `/auth/commonCode?userName=${userName}&case=8&type=1`, null, {
        customHost: 'Recruit',
        customService: 'MossRecruit'
      });
      if (res.result === 0) {
        onCountdown();
      }
    } catch (error) {}
  };

  const onCountdown = () => {
    let v = 60;
    setCountdown(v);
    const t = setInterval(() => {
      v--;
      if (v < 1) {
        clearInterval(t);
      }
      setCountdown(v);
    }, 1000);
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
            name='password'
            rules={[{ required: true, message: '登录密码不能为空' }]}
            extra={
              <Form.Item>
                <View
                  className={`${styles['page-eye-box']}`}
                  onClick={() => {
                    setIsShow(!isShow);
                  }}
                >
                  <Image src={isShow ? EyeYesIcon : EyeNoIcon} className={`${styles['page-eye-box-bt']}`} />
                </View>
              </Form.Item>
            }
          >
            <Input type={isShow ? 'text' : 'password'} placeholder='请输入登录密码' />
          </Form.Item>
          <Form.Item name='userName' rules={[{ required: true, message: '新手机号不能为空' }]}>
            <Input type='number' placeholder='请输入新手机号' />
          </Form.Item>
          <Form.Item
            name='verifCode'
            rules={[{ required: true, message: '短信验证码不能为空' }]}
            extra={
              <Form.Item>
                <Button
                  onPress={senValidMessage}
                  disabled={!!countdown}
                  type='ghost'
                  styles={{ rawText: { color: mergeTheme.brand_primary } }}
                  style={{
                    borderWidth: 0,
                    marginRight: -Number(pxTransform(20))
                  }}
                >
                  {!countdown ? '获取验证码' : `${countdown}秒后重试`}
                </Button>
              </Form.Item>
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
