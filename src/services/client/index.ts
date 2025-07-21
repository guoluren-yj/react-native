import { get, post } from '@/utils/http';

/** 线索-列表页面-列表 */
export const tenantLeadsList = (data?: API.Clue.TenantLeadsListReq) => {
  return post<API.Clue.TenantLeadsListRes>(`/tenantLeads/pageList`, data);
};

/** 线索-列表页面-新增 */
export const saveOrUpdate = (data?: API.Clue.SaveOrUpdateReq) => {
  return post<API.Clue.SaveOrUpdateRes>(`/tenantLeads/saveOrUpdate`, data);
};
