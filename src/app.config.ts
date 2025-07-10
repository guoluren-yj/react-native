export default defineAppConfig({
  pages: [
    'pages/tabbar/active-home/index',
    'pages/tabbar/clue/index',
    'pages/tabbar/client/index',
    'pages/tabbar/information/index',
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: 'WeChat',
    navigationBarTextStyle: 'black'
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
        pagePath: 'pages/tabbar/active-home/index',
        text: '首页',
        iconPath: './assets/images/tab_job@2x.png',
        selectedIconPath: './assets/images/tab_job_active@2x.png'
      },
      {
        pagePath: 'pages/tabbar/clue/index',
        text: '线索',
        iconPath: './assets/images/tab_job@2x.png',
        selectedIconPath: './assets/images/tab_job_active@2x.png'
      },
      {
        pagePath: 'pages/tabbar/client/index',
        text: '客户',
        iconPath: './assets/images/tab_job@2x.png',
        selectedIconPath: './assets/images/tab_job_active@2x.png'
      },
      {
        pagePath: 'pages/tabbar/information/index',
        text: '消息',
        iconPath: './assets/images/tab_job@2x.png',
        selectedIconPath: './assets/images/tab_job_active@2x.png'
      },
    ]
  },
})
