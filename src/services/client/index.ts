import { get, post } from '@/utils/http';

/** 线索-列表页面-列表 */
export const tenantLeadsList = (data?: API.Clue.TenantLeadsListReq) => {
  return post<API.Clue.TenantLeadsListRes>(`/tenantCustomer/queryTenantCustomerPage/${11}`, data);
};

/** 线索-列表页面-新增 */
export const saveOrUpdate = (data?: API.Client.SaveOrUpdateReq) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantCustomer/addTenantCustomer`, data);
};
