import { colorVariable } from '../styles/variable';
import { antdDefaultTheme } from './antd';

export const taroAppTheme = {
  taroBackgroundTextStyle: 'light',
  taroNavigationBarBackgroundColor: colorVariable.colorWhite,
  taroNavigationBarTextStyle: 'black',
  taroBackgroundColor: antdDefaultTheme.fill_body,
  taroTabBarColor: colorVariable.colorGray8,
  taroTabBarSelectedColor: colorVariable.colorBrand6,
  taroTabBarBackgroundColor: colorVariable.colorWhite,
  taroTabBarBorderStyle: 'white' as 'white' | 'black',
  rnStatusBarBarStyle: 'dark-content' as 'dark-content',
  rnStatusBarBackgroundColor: colorVariable.colorWhite
};
