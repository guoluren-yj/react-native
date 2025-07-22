import { get, post } from '@/utils/http';

/** 客户-列表页面-列表 */
export const tenantLeadsList = (data?: API.Clue.TenantLeadsListReq) => {
  return post<API.Clue.TenantLeadsListRes>(`/tenantCustomer/queryTenantCustomerPage/${11}`, data);
};

/** 客户-列表页面-新增 */
export const saveOrUpdate = (data?: API.Client.SaveOrUpdateReq) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantCustomer/addTenantCustomer`, data);
};

/** 客户-跟进-新增 */
export const addTenantCustomerFollow = (data?: API.Client.addTenantCustomerFollowReq) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantFollow/addTenantCustomerFollow`, data);
};

/** 客户-任务-新增 */
export const addTenantCustomerTask = (data?: API.Client.addTenantCustomerTaskReq) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantTask/addTenantCustomerTask`, data);
};
