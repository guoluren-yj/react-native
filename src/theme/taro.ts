import { colorVariable } from '../styles/variable';
import { antdDefaultTheme } from './antd';

export const taroAppTheme = {
  taroNavigationBarBackgroundColor: colorVariable.colorWhite,
  taroNavigationBarTextStyle: 'black',
  taroBackgroundTextStyle: 'light',
  taroBackgroundColor: antdDefaultTheme.fill_body,
  taroTabBarColor: colorVariable.colorGray8,
  taroTabBarSelectedColor: colorVariable.colorBrand6,
  taroTabBarBackgroundColor: colorVariable.colorWhite,
  taroTabBarBorderStyle: 'white' as 'white' | 'black',
  rnStatusBarBarStyle: 'dark-content' as 'dark-content',
  rnStatusBarBackgroundColor: colorVariable.colorWhite
};
