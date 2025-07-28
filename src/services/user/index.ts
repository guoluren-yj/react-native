import { get, post } from '@/utils/http';

/** 用户-获取用户信息 */
export const getClientUserInfo = () => {
  return get<API.User.UserInfo>('/roster/weizhi/clientPerson/getClientUserInfo', null, {
    customHost: 'Moss'
  });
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

/** 用户-用户公司列表 */
export const companyTenantList = () => {
  return get('/personalCenter/companyTenantList');
};
