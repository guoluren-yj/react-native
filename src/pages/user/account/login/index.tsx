import Taro from '@tarojs/taro';
import { WebView } from 'react-native-webview';

import { SERVICE_H5_DOMAIN } from '@/constants/application';
import { setToken } from '@/utils/auth';
import { StorageKeys, setStorage } from '@/utils/storage';

import { checkOpenApp } from '../../company/change/modle';

const webUrl = `${SERVICE_H5_DOMAIN}/#/pages/login/index`;

const Login = () => {
  const onMessage = async (res: any) => {
    const loginData = JSON.parse(res.nativeEvent?.data);
    console.info('loginData', loginData);
    if (loginData) {
      const { tenantCompanyInfoDTOList } = loginData;
      const userInfo = {
        loginAccount: loginData.loginAccount,
        userId: loginData.userId,
        realName: loginData.realName,
        nickName: loginData.nickName
      };
      await setToken(loginData.token);
      await setStorage(StorageKeys.UserInfo, {
        userInfo
      });
      if (tenantCompanyInfoDTOList.length > 0) {
        if (tenantCompanyInfoDTOList.length === 1) {
          const item = tenantCompanyInfoDTOList[0];
          checkOpenApp(userInfo, item);
          return;
        }
        Taro.navigateTo({
          url: `pages/user/company/change/index`
        });
      }
    }
  };

  return (
    <WebView
      source={{
        uri: webUrl
      }}
      originWhitelist={['*']}
      javaScriptEnabled
      onMessage={onMessage}
    />
  );
};
export default Login;
