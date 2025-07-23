import { get, post } from '@/utils/http';

/** 客户-列表页面-列表 */
export const tenantLeadsList = (data?: API.Client.TenantLeadsListReq) => {
  return post<API.Clue.TenantLeadsListRes>(`/tenantCustomer/queryTenantCustomerPage`, data);
};

/** 线索-详情页面-详情 */
export const queryTenantCustomerBase = (data?: API.Client.QueryDetailReq) => {
  return get<API.Client.QueryDetailRow>(`/tenantCustomer/queryTenantCustomerBase/${data?.id || ''}`);
};

/** 客户-跟进记录-新增 */
export const queryTenantCustomerFollowsPage = (data?: API.Client.QueryDetailReq) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantFollow/queryTenantCustomerFollowsPage/${data?.id}`, data);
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

/** 客户-任务-查询 */
export const queryTaskRecord = (data?: API.Client.QueryDetailReq) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantTask/queryTaskRecord`, data);
};

/** 客户-变更阶段 */
export const modifyTenantCustomerStage = (data?: { tenantCustomerId: string; stage: string }) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantCustomer/modifyTenantCustomerStage`, data);
};
