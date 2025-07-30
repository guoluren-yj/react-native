import { get, post } from '@/utils/http';

/** 客户-列表页面-列表 */
export const tenantLeadsList = (data?: API.Client.TenantLeadsListReq) => {
  return post<API.Clue.TenantLeadsListRes>(`/tenantCustomer/queryTenantCustomerPage`, data);
};

/** 客户-详情页面-详情 */
export const queryTenantCustomerBase = (data?: API.Client.QueryDetailReq) => {
  return get<API.Client.QueryDetailRow>(`/tenantCustomer/queryTenantCustomerBase/${data?.id || ''}`);
};

/** 客户-联系人-详情 */
export const queryCustomerContactDetail = (data?: API.Client.QueryDetailReq) => {
  return get<API.Client.QueryDetailRow>(`/tenantContacts/queryCustomerContactDetail/${data?.id || ''}`);
};

/** 客户-联系人-删除 */
export const deleteCustomerContact = (data?: API.Client.QueryDetailReq) => {
  return post<API.Client.QueryDetailRow>(`/tenantContacts/deleteCustomerContact/${data?.id || ''}`);
};

/** 客户-资料详情 */
export const queryTenantCustomerInfoDetail = (data?: API.Client.QueryDetailReq) => {
  return get<API.Client.QueryDetailRow>(`/tenantCustomer/queryTenantCustomerInfoDetail/${data?.id || ''}`);
};

/** 客户-应用信息详情 */
export const queryCustomerAppInfo = (data?: API.Client.QueryDetailReq) => {
  return get<API.Client.QueryDetailRow>(`/tenantCustomer/queryCustomerAppInfo?id=${data?.id || ''}`);
};

/** 客户-跟进记录 */
export const queryTenantCustomerFollowsPage = (data?: API.Client.QueryDetailReq) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantFollow/queryTenantCustomerFollowsPage/${data?.id}`, data);
};

/** 客户-跟进记录 */
export const queryTenantCustomerContactFollowsPage = (data?: API.Client.QueryDetailReq) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantFollow/queryTenantCustomerContactFollowsPage/${data?.id}`, data);
};

/** 客户-联系人-查询 */
export const queryCustomerContacts = (data?: API.Client.QueryDetailReq) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantContacts/queryCustomerContacts`, data);
};

/** 客户-列表页面-新增 */
export const saveOrUpdate = (data?: API.Client.SaveOrUpdateReq) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantCustomer/addTenantCustomer`, data);
};

/** 客户-查重 */
export const checkDuplicate = (data?: any) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantLeads/checkDuplicate`, data);
};

/** 客户-列表页面-编辑 */
export const editTenantCustomer = (data?: API.Client.SaveOrUpdateReq) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantCustomer/editeTenantCustomer/${data?.tenantCustomerId}`, data);
};

/** 客户-跟进-新增 */
export const addTenantCustomerFollow = (data?: API.Client.addTenantCustomerFollowReq) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantFollow/addTenantCustomerFollow`, data);
};

/** 客户-编辑客户查询 */
export const queryTenantCustomerDetail = (data?: { tenantCustomerId: string }) => {
  return get<API.Client.SaveOrUpdateRes>(`/tenantCustomer/queryTenantCustomerDetail/${data?.tenantCustomerId}`, data);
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

/** 客户-认领客户 */
export const claimTenantCustomer = (data?: { tenantCustomerId: string }) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantCustomer/claimTenantCustomer`, data);
};

/** 客户-释放客户 */
export const releaseTenantCustomer = (data?: { tenantCustomerId: string }) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantCustomer/releaseTenantCustomer`, data);
};

/** 客户-转移客户 */
export const transferTenantCustomer = (data?: {
  tenantCustomerId: string;
  targetUserId: string;
  targetUserName: string;
}) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantCustomer/transferTenantCustomer`, data);
};

/** 客户-编辑协作 */
export const modifyTenantCustomerAssistant = (data?: {
  tenantCustomerId: string;
  assistantList: { userId: string; userName: string }[];
}) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantCustomer/modifyTenantCustomerAssistant`, data);
};

/** 客户-重点关注 */
export const focusOnTenantCustomer = (data?: { tenantCustomerId: string; focus: boolean }) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantUserFocus/focusOnTenantCustomer`, data);
};

/** 客户-添加联系人 */
export const addCustomerContact = (data?: { tenantCustomerId: string }) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantContacts/addCustomerContact/${data?.tenantCustomerId}`, data);
};

/** 客户-编辑联系人 */
export const editCustomerContact = (data?: { id: string }) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantContacts/editCustomerContact/${data?.id}`, data);
};

/** 客户 */
export const queryCurrentTenantIdentity = () => {
  return get<API.Client.SaveOrUpdateRes>(`/tenantIdentity/queryCurrentTenantIdentity`, {});
};

/** 客户-编辑或保存银行卡 */
export const saveOrUpdateTenantCustomerBank = (data?: API.Client.QueryDetailReq) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantCustomerBank/saveOrUpdateTenantCustomerBank`, data);
};

/** 客户-开票-编辑或保存开票信息 */
export const saveOrUpdateTenantCustomerInvoiceConfig = (data?: API.Client.QueryDetailReq) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantCustomerInvoiceConfig/saveOrUpdateTenantCustomerInvoiceConfig`, data);
};

/** 客户-启动 */
export const activeTenantCustome = (data?: any) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantCustomer/activeTenantCustome/${data?.tenantCustomerId}`, data);
};

/** 客户-发票详情-发票信息 */
export const getTenantCustomerInvoiceDetail = (data: API.Client.GetTenantCustomerInvoiceDetailReq) => {
  return get<API.Client.GetTenantCustomerInvoiceDetailRes>(
    `/tenantCustomerInvoice/getTenantCustomerInvoiceDetail/${data.id}`
  );
};

/** 客户-发票-编辑发票 */
export const saveOrUpdateTenantCustomerInvoice = (data?: API.Client.SaveOrUpdateTenantCustomerInvoiceRes) => {
  return post<API.Client.SaveOrUpdateTenantCustomerInvoiceRes>(
    `/tenantCustomerInvoice/saveOrUpdateTenantCustomerInvoice`,
    data
  );
};

/** 客户-开票信息 */
export const queryInvoiceConfigByTenantCustomerId = (data?: { tenantCustomerId: string }) => {
  return get<API.Client.QueryDetailRow>(
    `/tenantCustomerInvoiceConfig/queryInvoiceConfigByTenantCustomerId/${data?.tenantCustomerId}`
  );
};

/** 客户-银行卡 */
export const queryTenantBankByTenantCustomerId = (data?: { tenantCustomerId: string }) => {
  return get<API.Client.QueryDetailRow>(
    `/tenantCustomerBank/queryTenantBankByTenantCustomerId/${data?.tenantCustomerId}`
  );
};

/** 客户-合同-合同详情 */
export const queryCustomerContractDetail = (data: API.Client.QueryCustomerContractDetailReq) => {
  return get<API.Client.QueryCustomerContractDetailRes>(
    `/tenantCustomerContract/queryCustomerContractDetail/${data.id}`,
    data
  );
};

/** 客户-合同-添加 */
export const addCustomerContract = (data: API.Client.AddCustomerContractReq) => {
  return post(`/tenantCustomerContract/addCustomerContract/${data?.id}`, data);
};

/** 客户-合同-编辑 */
export const editCustomerContract = (data: API.Client.AddCustomerContractReq) => {
  return post(`/tenantCustomerContract/editCustomerContract/${data?.id}`, data);
};

/** 客户-合同-查询 */
export const queryTenantCustomerContractPage = (data?: any) => {
  return post<API.Client.SaveOrUpdateRes>(
    `/tenantCustomerContract/queryTenantCustomerContractPage/${data?.tenantCustomerId}`,
    data
  );
};

/** 客户-合同-终止 */
export const terminateCustomerContract = (data?: any) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantCustomerContract/terminateCustomerContract/${data?.id}`, data);
};

/** 客户-开票信息 */
export const queryTenantCustomerInvoiceByTenantCustomerId = (data?: any) => {
  return get<API.Client.QueryDetailRow>(
    `/tenantCustomerInvoice/queryTenantCustomerInvoiceByTenantCustomerId/${data?.tenantCustomerId}`
  );
};

/** 客户-合同-终止 */
export const delTenantCustomerInvoice = (data?: any) => {
  return post<API.Client.SaveOrUpdateRes>(`/tenantCustomerInvoice/delTenantCustomerInvoice/${data?.id}`, data);
};
