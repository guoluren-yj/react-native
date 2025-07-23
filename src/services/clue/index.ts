import { get, post } from '@/utils/http';

/** 线索-列表页面-列表 */
export const tenantLeadsList = (data?: API.Clue.TenantLeadsListReq) => {
  return post<API.Clue.TenantLeadsListRes>(`/tenantLeads/pageList`, data);
};

/** 线索-列表页面-新增 */
export const saveOrUpdate = (data?: API.Clue.SaveOrUpdateReq) => {
  return post<API.Clue.SaveOrUpdateRes>(`/tenantLeads/saveOrUpdate`, data);
};

/** 线索-详情页面-详情 */
export const queryDetail = (data?: API.Clue.QueryDetailReq) => {
  return get<API.Clue.QueryDetailRes>(`/tenantLeads/queryDetail/${data?.id || ''}`);
};

/** 线索-详情页面-详情-共享平台信息 */
export const platformShareInfo = (customerId: string) => {
  return get<API.Clue.QueryDetailRes>(`/tenantLeads/platformShareInfo/${customerId}`);
};

/** 线索-详情页面-tab跟进记录 */
export const queryFollowUpRecord = (data?: API.Clue.QueryFollowUpRecordReq) => {
  return post<API.Clue.QueryFollowUpRecordRes>(`/tenantFollow/queryFollowUpRecord`, data);
};

/** 线索-列表页面-新建跟进 */
export const addFollowUpRecord = (data?: API.Clue.AddFollowUpRecordReq) => {
  return post(`/tenantFollow/addFollowUpRecord`, data);
};

/** 线索-列表页面-新建任务 */
export const addTask = (data?: API.Clue.AddTaskReq) => {
  return post(`/tenantTask/addTask`, data);
};

/** 线索-列表页面-任务记录 */
export const queryTaskRecord = (data?: API.Clue.QueryTaskRecordReq) => {
  return post<API.Clue.QueryTaskRecordRes>(`/tenantTask/queryTaskRecord`, data);
};

/** 线索-详情页面-转为客户 */
export const convertCustomer = (data?: API.Client.SaveOrUpdateReq) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantLeads/convertCustomer`, data);
};

/** 线索-详情页面-更新状态 */
export const updateStatus = (data?: API.Clue.UpdateStatusReq) => {
  return post(`/tenantLeads/updateStatus`, data);
};

/** 线索-详情页面-领取线索 */
export const receive = (data?: API.Clue.ReceiveReq) => {
  return get(`/tenantLeads/receive/${data?.id}`);
};

/** 线索-详情页面-释放线索 */
export const release = (data?: API.Clue.ReleaseReq) => {
  return get(`/tenantLeads/release/${data?.id}`);
};

/** 线索-详情页面-删除线索 */
export const deleteClue = (data?: API.Clue.DelReq) => {
  return get(`/tenantLeads/delete/${data?.id}`);
};

/** 线索-详情页面-转移线索 */
export const transferClue = (data?: API.Clue.TransferReq) => {
  return post(`/tenantLeads/transfer`, data);
};
