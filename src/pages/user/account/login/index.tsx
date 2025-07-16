import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';

import { StorageKeys, setStorage } from '@/utils/storage';

const Login = () => {
  return (
    <View>
      <View
        style={{ width: 100, height: 100, backgroundColor: 'red', marginTop: 100 }}
        onClick={async () => {
          await setStorage(StorageKeys.Token, '1');
          Taro.reLaunch({
            url: '/pages/home/list/index'
          });
        }}
      >
        <Text>点我进首页</Text>
      </View>
    </View>
  );
};
export default Login;
