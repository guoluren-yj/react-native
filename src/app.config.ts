import { mergeTheme } from '@/theme';

export default defineAppConfig({
  /** 入口页面 */
  entryPagePath: 'pages/client/list/index',
  pages: [
    'pages/home/list/index',
    'pages/client/list/index',
    'pages/clue/list/index',
    'pages/home/list-filter/index',
    'pages/clue/add/index',
    'pages/clue/list-filter/index',
    'pages/clue/follow/index',
    'pages/clue/task/index',
    'pages/clue/detail/index',
    'pages/clue/share-detail/index',
    'pages/information/list/index',
    'pages/information/detail/index',
    'pages/client/search/index',
    'pages/client/detail/index',
    'pages/common/mission-log-detail/index',
    'pages/client/detail/secondlevel/contact-detail/index',
    'pages/client/detail/secondlevel/invoice-detail/index',
    'pages/client/detail/secondlevel/contract-detail/index',
    'pages/client/add/index',
    'pages/client/contact/add/index',
    'pages/user/company/change/index',
    'pages/user/account/manger/index',
    'pages/user/account/edit-phone/index',
    'pages/user/account/close/index',
    'pages/common/application-version/index',
    'pages/user/account/login/index',
    'pages/common/webview/index',
    'pages/common/select-page/index',
    'pages/common/select-personnel/index',
    'pages/common/client-identity/index',
    'pages/client/list-filter/index',
    'pages/client/add-follow/index',
    'pages/client/add-task/index',
    'pages/client/edit-bank-card/index',
    'pages/client/edit-make-invoice/index',
    'pages/client/activate-customer-personage/index'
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
        pagePath: 'pages/clue/list/index',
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
