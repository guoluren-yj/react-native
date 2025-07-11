// import { setCookie } from '@/utils/auth';
// import { isDev } from '@/utils/is';
// import { getUrlParam } from '@/utils/tools';

// /**
//  * 在地址栏中获取参数，预生产和生产环境如果参数有值，则做cookie，否则返回参数对象
//  */
// export const onGetParamFromUrl = () => {
//   const token = getUrlParam('ms_member_token') || getUrlParam('member_token');
//   const cid = getUrlParam('ms_cid') || getUrlParam('Mscid');
//   const appCode = getUrlParam('appCode');
//   if (token && cid && !isDev()) {
//     const date = new Date();
//     const expiresDays = 7;
//     date.setTime(date.getTime() + expiresDays * 24 * 3600 * 1000);
//     setCookie('ms_member_token', token, date);
//     setCookie('ms_cid', cid, date);
//     setCookie('app_code', appCode, date);
//     window.location.href = `${window.location.origin}${window.location.pathname}`;
//   }
//   return { token, cid, appCode };
// };
