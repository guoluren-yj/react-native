import Taro from '@tarojs/taro';
import { WebView } from 'react-native-webview';

import { SERVICE_H5_DOMAIN } from '@/constants/application';
import { StorageKeys, setStorage } from '@/utils/storage';

const webUrl = `${SERVICE_H5_DOMAIN}/#/pages/login/index`;

const Login = () => {
  const onMessage = async (res: any) => {
    const loginData = JSON.parse(res.nativeEvent?.data);
    console.log('loginData', loginData);
    if (loginData) {
      await setStorage(StorageKeys.Token, loginData.token);
      Taro.navigateTo({
        url: `pages/user/company/change/index`
      });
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
