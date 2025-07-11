// *******注意当前目录为http使用的工具函数 公共工具函数在tools文件******
import Taro from '@tarojs/taro';

/**
 * @description 获取当前页url
 */
export const getCurrentPageUrl = () => {
  let pages = Taro.getCurrentPages();
  let currentPage = pages[pages.length - 1];
  let url = currentPage.route;
  return url;
};
