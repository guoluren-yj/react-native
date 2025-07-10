// 导入taro
import Taro from "@tarojs/taro";

const get = (key: string, callback: (res: any) => void) => {
  return Taro.getStorage({
    key: key,
    complete: function (res) {
      callback(res);
    },
  });
};

const set = (key: string, value: string | undefined) => {
  Taro.setStorage({
    key: key,
    data: value,
  });
};

export default {
  get,
  set,
};
