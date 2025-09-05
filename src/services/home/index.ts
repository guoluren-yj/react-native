import { get, post } from '@/utils/http';

/** 首页-列表页面-列表 */
export const queryTaskRecordByHomePage = (data?: API.Task.ListReq) => {
  return post<API.Task.ListRes>(`/tenantTask/queryTaskRecordByHomePage`, data);
};

/** 首页-日历统计 */
export const queryTaskCalendarByHomePage = (data?: any) => {
  return post<any>(`/tenantTask/queryTaskCalendarByHomePage`, data);
};

/** 查询首页的tab配置 */
export const getHomeTabConfig = () => {
  return get<any>(`/index/tabConfig`);
};

/** 查询任务详情 */
export const queryTaskDetail = (id: string, bizType: string) => {
  if (bizType === '1') {
    // 线索
    return get<any>(`/tenantTask/queryLeadsTaskDetail/${id}`, null);
  }
  return get<any>(`/tenantTask/queryCustomerTaskDetail/${id}`, null);
};

/** 删除任务 */
export const deleteTask = (id: any) => {
  return get<any>(`/tenantTask/deleteTask/${id}`);
};

/** 编辑任务/修改状态 */
export const editTask = (data: any) => {
  return post<any>(`/tenantTask/editTask`, data);
};
