import { mergeTheme } from '@/theme';

export default defineAppConfig({
  /** 入口页面 */
  entryPagePath: 'pages/client/list/index',
  pages: [
    'pages/client/list/index',
    'pages/clue/list-filter/index',
    'pages/home/index',
    'pages/clue/list/index',
    'pages/clue/detail/index',
    'pages/information/list/index',
    'pages/client/search/index',
    'pages/client/detail/index'
  ],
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
    selectedColor: '#00B6FD',
    backgroundColor: '#fff',
    borderStyle: 'white',
    custom: false,
    list: [
      {
        pagePath: 'pages/home/index',
        text: '首页',
        iconPath: './assets/images/tab_job@2x.png',
        selectedIconPath: './assets/images/tab_job_active@2x.png'
      },
      {
        pagePath: 'pages/clue/list/index',
        text: '线索',
        iconPath: './assets/images/tab_job@2x.png',
        selectedIconPath: './assets/images/tab_job_active@2x.png'
      },
      {
        pagePath: 'pages/client/list/index',
        text: '客户',
        iconPath: './assets/images/tab_job@2x.png',
        selectedIconPath: './assets/images/tab_job_active@2x.png'
      },
      {
        pagePath: 'pages/information/list/index',
        text: '消息',
        iconPath: './assets/images/tab_job@2x.png',
        selectedIconPath: './assets/images/tab_job_active@2x.png'
      }
    ]
  }
});
