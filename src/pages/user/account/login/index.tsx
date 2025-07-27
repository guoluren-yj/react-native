import Taro from '@tarojs/taro';
import { WebView } from 'react-native-webview';
import { useDispatch, useSelector } from 'react-redux';

import { SERVICE_H5_DOMAIN } from '@/constants/application';
import { setUserInfo } from '@/store/reducer/user';
import { setToken } from '@/utils/auth';
import useLogin from '@/utils/hooks/use-login';

const webUrl = `${SERVICE_H5_DOMAIN}/#/pages/login/index`;

const Login = () => {
  const dispatch = useDispatch();
  const { checkOpenApp } = useLogin();

  const onMessage = async (res: any) => {
    const loginData = JSON.parse(res.nativeEvent?.data);
    if (loginData) {
      const { tenantCompanyInfoRespList } = loginData;
      const userInfo = {
        loginAccount: loginData.loginAccount,
        userId: loginData.userId,
        realName: loginData.realName,
        nickName: loginData.nickName
      };
      await setToken(loginData.token);
      dispatch(setUserInfo(userInfo));
      if (tenantCompanyInfoRespList.length > 0) {
        if (tenantCompanyInfoRespList.length === 1) {
          const item = tenantCompanyInfoRespList[0];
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
