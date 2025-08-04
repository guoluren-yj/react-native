import { Button, Form, Icon, Input } from '@ant-design/react-native';
import { Image, ScrollView, Text, View } from '@tarojs/components';
import Taro, { pxTransform } from '@tarojs/taro';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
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
  const { t } = useTranslation(['user', 'common']);
  const { user } = useSelector(mapStateToProps, shallowEqual);
  const [isShow, setIsShow] = useState(false);
  const [form] = Form.useForm();
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    Taro.setNavigationBarTitle({ title: t('user.editAccount.title') });
  }, []);

  const onSubmit = async () => {
    try {
      Taro.showLoading({
        title: t('user.editAccount.message.loading')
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
          title: t('user.editAccount.message.success'),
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
          title: t('user.editAccount.userName.messageErr'),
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
    const time = setInterval(() => {
      v--;
      if (v < 1) {
        clearInterval(time);
      }
      setCountdown(v);
    }, 1000);
  };

  return (
    <View className='page-container'>
      <Text className={`${styles['page-top']} text-title`}>{t('user.editAccount.title')}</Text>
      <ScrollView>
        <Form
          form={form}
          layout='horizontal'
          initialValues={{
            phoneNumber: user.userInfo.loginAccount
          }}
        >
          <Form.Item label={t('user.editAccount.phoneNumber.title')} name='phoneNumber'>
            <Input type='number' placeholder={t('user.editAccount.phoneNumber.placeholder')} textAlign='right' />
          </Form.Item>
          <Form.Item
            name='password'
            rules={[{ required: true, message: t('user.editAccount.password.message') }]}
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
            <Input type={isShow ? 'text' : 'password'} placeholder={t('user.editAccount.password.placeholder')} />
          </Form.Item>
          <Form.Item name='userName' rules={[{ required: true, message: t('user.editAccount.userName.message') }]}>
            <Input type='number' placeholder={t('user.editAccount.userName.placeholder')} />
          </Form.Item>
          <Form.Item
            name='verifCode'
            rules={[{ required: true, message: t('user.editAccount.verifCode.message') }]}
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
                  {!countdown
                    ? t('user.editAccount.verifCode.getCode')
                    : `${countdown}${t('user.editAccount.verifCode.count')}`}
                </Button>
              </Form.Item>
            }
          >
            <Input type='number' placeholder={t('user.editAccount.verifCode.placeholder')} />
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
          {t('common:button.confirm')}
        </Button>
      </View>
    </View>
  );
};
export default EditPhone;
