import i18n from '@/utils/i18n';
import { isDev } from '@/utils/is';

/** http类型 */
export enum HttpMethods {
  Get = 'GET',
  Post = 'POST'
}

/** API域名 */
export const SERVICE_DOMAIN = process.env.TARO_APP_API;

/** 主要mime类型 */
export const MAIN_MIME = 'application/json';

/** 接口环境前缀 */
const API_PREFIX = isDev() ? 'pre' : '';

/** 自定义服务域名 */
export const CustomHost = {
  MossSmarthr: `http://${API_PREFIX}smarthr.viphrm.com`,
  Recruit: `http://${API_PREFIX}recruit.viphrm.com`,
  Moss: `http://${API_PREFIX}moss.viphrm.com`,
  MossGroup: `http://${API_PREFIX}companygroup.viphrm.com`,
  MossRecruit: `http://${API_PREFIX}moss-recruit.viphrm.com`
};

/** 自定义服务路径 */
export const CustomService = {
  Crm: '/crm/server',
  MossSmarthr: '/api',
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
