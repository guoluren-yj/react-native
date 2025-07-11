/** 主要mime类型 */
export const MAIN_MIME = 'application/json';

/** 请求域名 */
export const SERVICE_DOMAIN = process.env.TARO_APP_API;

/** 配置 customService 可选择的服务 */
export enum CustomService {
  Moa = 'https://s.login.viphrm.com',
  MoaPre = 'https://pre.s.login.viphrm.com',
  Moss = 'https://moss.viphrm.com',
  MossPre = 'https://premoss.viphrm.com',
  Roster = 'https://mosscallcenter.viphrm.com',
  RosterPre = 'https://premoss-recruit.viphrm.com',
  Tripartite = 'https://smarthr.viphrm.com',
  TripartitePre = 'https://prethird.viphrm.com',
  Recruit = 'https://mossrecruit.viphrm.com',
  RecruitPre = 'https://prerecruit.viphrm.com'
}

/** customService keys */
export enum CustomServiceKeys {
  Moa = 'Moa',
  Moss = 'Moss',
  Roster = 'Roster',
  Tripartite = 'Tripartite',
  Recruit = 'Recruit'
}

/** 配置 pickService 可选择的服务 */
export enum ServiceUrl {
  Base = '/hrTrading/commonNew',
  Server = '/perkins-member-server'
}

/** 业务 code */
export const BUSINESS_CODE: Recordable<number> = {
  SUCCESS: 0,
  AUTHENTICATE: 401,
  UNKNOWN_ERROR: 997,
  NETWORK_OUTAGE: 998,
  MAINTENANCE: 999,
  UNKNOWN_SERVICE_ERROR: 99996,
  HTTP_ERROR: 9999
};

/** 业务 msg */
export const BUSINESS_MESSAGE: Recordable<string> = {
  0: '成功',
  401: '登陆已过期，请重新登陆！',
  997: '网络请求异常',
  998: '网络原因，请检查网络后继续！',
  999: '系统维护中，请联系管理员。',
  9999: '服务异常',
  99996: '未知错误'
};

/** http code */
export const HTTP_CODE: Recordable<number> = {
  SUCCESS: 200,
  CLIENT_ERROR: 400,
  AUTHENTICATE: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  SERVER_ERROR: 500,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
  GATEWAY_TIMEOUT: 504
};

/** http msg */
export const HTTP_MESSAGE: Recordable<string> = {
  200: '服务器成功返回请求的数据。',
  201: '新建或修改数据成功。',
  202: '一个请求已经进入后台排队（异步任务）。',
  204: '删除数据成功。',
  400: '发出的请求有错误，服务器没有进行新建或修改数据的操作。',
  401: '用户没有权限（令牌、用户名、密码错误）。',
  403: '用户得到授权，但是访问是被禁止的。',
  404: '发出的请求针对的是不存在的记录，服务器没有进行操作。',
  406: '请求的格式不可得。',
  410: '请求的资源被永久删除，且不会再得到的。',
  422: '当创建一个对象时，发生一个验证错误。',
  500: '服务器发生错误，请检查服务器。',
  502: '网关错误。',
  503: '服务不可用，服务器暂时过载或维护。',
  504: '网关超时。'
};
