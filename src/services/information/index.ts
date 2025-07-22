import { get, post } from '@/utils/http';

/** 消息-列表页面-列表 */
export const queryByPageFromUser = (data?: API.Information.ListReq) => {
  return post<API.Information.ListRes>(`/message/queryByPageFromUser`, data);
};

/** 消息-列表页面-统计每个分类的未读消息数量 */
export const messageCategory = (data?: any) => {
  return get<any>(`/message/messageCategory`, data);
};

/** 消息-列表页面-根据id查询消息内容详情 */
export const getMsgDetail = (data?: any) => {
  return get<any>(`/message/getMsgDetail`, data);
};

/** 消息-消息删除 */
export const delMsg = (id?: any) => {
  return post<any>(`/message/delMsg?id=${id}`);
};
