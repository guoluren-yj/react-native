import { get, post } from '@/utils/http';

/** 首页-列表页面-列表 */
export const queryTaskCalendarByHomePage = (data?: API.Task.ListReq) => {
  return post<API.Task.ListRes>(`/tenantTask/queryTaskCalendarByHomePage`, data);
};
