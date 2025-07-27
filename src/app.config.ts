import routes from '@/router/index';

import { mergeTheme } from '@/theme';

export default defineAppConfig({
  /** 入口页面 */
  entryPagePath: 'pages/client/list/index',
  pages: routes,
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: 'WeChat',
    navigationBarTextStyle: 'black',
    backgroundColor: mergeTheme.fill_body
  },
  /** tabBar配置 */
  tabBar: {
    color: '#969799',
    selectedColor: mergeTheme.colorBrand6,
    backgroundColor: '#fff',
    borderStyle: 'white',
    custom: false,
    list: [
      {
        pagePath: 'pages/home/list/index',
        text: '首页',
        iconPath: './assets/images/tab_home@2x.png',
        selectedIconPath: './assets/images/tab_home_active@2x.png'
      },
      {
        pagePath: 'pages/clue/manage/list/index',
        text: '线索',
        iconPath: './assets/images/tab_clue@2x.png',
        selectedIconPath: './assets/images/tab_clue_active@2x.png'
      },
      {
        pagePath: 'pages/client/list/index',
        text: '客户',
        iconPath: './assets/images/tab_client@2x.png',
        selectedIconPath: './assets/images/tab_client_active@2x.png'
      },
      {
        pagePath: 'pages/information/list/index',
        text: '消息',
        iconPath: './assets/images/tab_information@2x.png',
        selectedIconPath: './assets/images/tab_information_active@2x.png'
      }
    ]
  }
});
