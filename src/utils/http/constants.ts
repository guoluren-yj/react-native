import { SERVICE_DOMAIN } from '@/constants/application';
import i18n from '@/utils/i18n';
import { isDev } from '@/utils/is';

/** http类型 */
export enum HttpMethods {
  Get = 'GET',
  Post = 'POST'
}

/** 主要mime类型 */
export const MAIN_MIME = 'application/json';

/** 接口环境前缀 */
// const API_PREFIX = isDev() ? 'pre' : '';

// /** Http协议 */
// const HTTP = isDev() ? 'http' : 'https';

/** 自定义服务域名 */
// export const CustomHost = {
//   MossSmarthr: `${HTTP}://${API_PREFIX}smarthr.viphrm.com`,
//   Recruit: `${HTTP}://${API_PREFIX}recruit.viphrm.com`,
//   Moss: `${HTTP}://${API_PREFIX}moss.viphrm.com`,
//   MossGroup: `${HTTP}://${API_PREFIX}companygroup.viphrm.com`,
//   MossRecruit: `${HTTP}://${API_PREFIX}moss-recruit.viphrm.com`
// };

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

/** 业务code */
export const BusinessCode = {
  Success: 0,
  Authenticate: 401,
  HttpFail: 800
};

/** 业务错误信息 */
export const BusinessMessage = {
  DefaultFail: i18n.t('common:request.defaultFail'),
  HttpFail: i18n.t('common:http.fail')
};

/** http code */
export const HttpCode = {
  Success: 200
};
