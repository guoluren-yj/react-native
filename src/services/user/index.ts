import { APP_ID } from '@/constants/application';
import { get, post } from '@/utils/http';

/** 用户-获取用户信息 */
export const getClientUserInfo = () => {
  return get<API.User.UserInfo>('/personalCenter/queryLoginUserInfo');
};

/** 用户-租户业务配置 */
export const queryConfig = () => {
  return get('/tenantConfig/queryConfig');
};

/** 用户-获取用户app权限 */
export const getUserAppAuth = () => {
  return get('/user/app/list', null, {
    customHost: 'Moss',
    customService: 'PermissionServer'
  });
};

/** 用户-获取crm功能权限 */
export const getUserFunctionList = () => {
  return get(`/user/function/list/${APP_ID}`, null, {
    customHost: 'MossRecruit',
    customService: 'PermissionServer'
  });
};

/** 用户-用户公司列表 */
export const companyTenantList = () => {
  return get('/personalCenter/companyTenantList');
};
