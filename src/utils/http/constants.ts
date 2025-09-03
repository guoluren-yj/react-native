import { SERVICE_DOMAIN } from '@/constants/application';
import i18n from '@/utils/i18n';

/** http类型 */
export enum HttpMethods {
  Get = 'GET',
  Post = 'POST'
}

/** 主要mime类型 */
export const MAIN_MIME = 'application/json';

/** 自定义域名 */
export const CustomHost = {
  MossSmarthr: SERVICE_DOMAIN,
  Recruit: SERVICE_DOMAIN,
  Moss: SERVICE_DOMAIN,
  MossGroup: SERVICE_DOMAIN,
  MossRecruit: SERVICE_DOMAIN
};

/** 自定义服务路径 */
export const CustomService = {
  Crm: '/crm/server',
  MossSmarthr: '/smarthr/api',
  MossRecruit: '/home-server',
  PermissionServer: '/permissionServer',
  MossUserCenter: '/mossUserCenter',
  Privacy: '/privacy'
};

/** 接口返回业务code */
export const BusinessCode = {
  Success: 0,
  Authenticate: 401,
  HttpFail: 800
};

/** 接口返回业务错误信息 */
export const BusinessMessage = {
  DefaultFail: i18n.t('common:request.defaultFail'),
  HttpFail: i18n.t('common:http.fail')
};

/** http请求code */
export const HttpCode = {
  Success: 200
};
