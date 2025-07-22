import { get, post } from '@/utils/http';

/** 首页-列表页面-列表 */
export const queryTaskRecordByHomePage = (data?: API.Task.ListReq) => {
  return post<API.Task.ListRes>(`/tenantTask/queryTaskRecordByHomePage`, data);
};

/** 首页-日历统计 */
export const queryTaskCalendarByHomePage = (data?: any) => {
  return post<any>(`/tenantTask/queryTaskCalendarByHomePage`, data);
};
