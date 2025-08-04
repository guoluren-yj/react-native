import Taro from '@tarojs/taro';
import { WebView } from 'react-native-webview';
import { useDispatch, useSelector } from 'react-redux';

import { SERVICE_H5_DOMAIN } from '@/constants/application';
import { setCompanyInfo, setUserInfo } from '@/store/reducer/user';
import { setToken } from '@/utils/auth';
import useLogin from '@/utils/hooks/use-login';
import { getCurrentLang } from '@/utils/i18n';

const Login = () => {
  const webUrl = `${SERVICE_H5_DOMAIN}/#/pages/login/index?lang=${getCurrentLang()}`;
  const dispatch = useDispatch();
  const { checkOpenApp } = useLogin();

  const onMessage = async (res: any) => {
    const loginData = JSON.parse(res.nativeEvent?.data);
    if (loginData) {
      const { tenantCompanyInfoRespList } = loginData;
      const newUserInfo: any = {
        loginAccount: loginData.loginAccount,
        userId: loginData.userId,
        realName: loginData.realName,
        nickName: loginData.nickName
      };
      await setToken(loginData.token);
      dispatch(setUserInfo(newUserInfo));
      dispatch(setCompanyInfo(newUserInfo?.companyInfo));
      if (tenantCompanyInfoRespList.length > 0) {
        if (tenantCompanyInfoRespList.length === 1) {
          const item = tenantCompanyInfoRespList[0];
          checkOpenApp(newUserInfo, item);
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
      incognito // 清缓存
    />
  );
};
export default Login;
