import Taro from '@tarojs/taro';

// 自定义请求前拦截器
// const customInterceptor = (chain) => {
//   const requestParams = chain.requestParams;
//   return chain.proceed(requestParams).then((res) => {
//     // 只要请求成功，不管返回什么状态码，都走这个回调
//     if (res.statusCode === HTTP_CODE.NOT_FOUND) {
//       return Promise.reject('请求资源不存在');
//     } else if (res.statusCode === HTTP_CODE.BAD_GATEWAY) {
//       return Promise.reject('服务端出现了问题');
//     } else if (res.statusCode === HTTP_CODE.FORBIDDEN) {
//       return Promise.reject('没有权限访问');
//     } else if (res.statusCode === HTTP_CODE.AUTHENTICATE) {
//       return Promise.reject('需要鉴权');
//     } else if (res.statusCode === HTTP_CODE.SUCCESS) {
//       return res.data;
//     }
//   });
// };

// Taro 提供了两个内置拦截器
// logInterceptor - 用于打印请求的相关信息
// timeoutInterceptor - 在请求超时时抛出错误。
// const interceptors = [Taro.interceptors.logInterceptor];
const interceptors: any = [];

export default interceptors;
