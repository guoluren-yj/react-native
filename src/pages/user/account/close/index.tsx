import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { pxTransform } from '@tarojs/taro';
import { useState } from 'react';

import { mergeTheme } from '@/theme';
import { clearLoginCache, goLogin } from '@/utils/hooks/use-login/helper';
import fetchApi from '@/utils/http';

import styles from './index.module.scss';

const LogoffAccount = () => {
  const reset = async () => {
    try {
      Taro.showLoading({
        title: '注销中...'
      });
      const res = await fetchApi('POST', `/personalCenter/cancelAccount`);
      if (res.result === 0) {
        Taro.showToast({
          title: '注销成功',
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
  const onButtonClick = () => {
    Taro.showModal({
      title: '确定要注销账号？',
      content: '',
      confirmColor: mergeTheme.colorBrand6,
      success: function (res) {
        if (res.confirm) {
          reset();
        } else if (res.cancel) {
        }
      }
    });
  };

  return (
    <View className={`${styles['page']} 'page-container'`}>
      <Text className={`${styles['page-top']} text-title`}>注销账号</Text>
      <Text className='text-subtitle px-32' style={{ lineHeight: Number(pxTransform(45)) }}>{`账户注销请注意以下事项：
• 数据清除：注销完成后，所有账户信息、客户数据及历史记录将被永久删除且不可恢复，请确保已提前备份。
• 服务终止：系统访问权限将立即关闭，包括移动端、API接口及第三方集成功能。
• 费用与权益：账户余额、未消耗服务或权益将自动失效，恕不退还(如有特殊约定除外）。
• 后续影响：若需重新使用，需重新注册并配置数据。`}</Text>
      <View className={styles['page-bottom']}>
        <View className={`${styles['page-bottom-title-box']} line-bottom`}>
          <Text className={styles['page-bottom-title-box-title']}>
            注销成功后将账户所有数据将永久删除不可恢复，请慎重考虑
          </Text>
        </View>
        <Button
          type='primary'
          style={{
            borderRadius: 32,
            borderWidth: 0,
            backgroundColor: '#F33F3F'
          }}
          onPress={onButtonClick}
        >
          确定
        </Button>
      </View>
    </View>
  );
};
export default LogoffAccount;
