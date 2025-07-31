import { get, post } from '@/utils/http';

/** 公共-获取区块/字段配置 */
export const queryTenantFieldsByBlock = (data?: API.Common.QueryTenantFieldsByBlockReq) => {
  return post<API.Common.QueryTenantFieldsByBlockRes>('/tenantFieldsBlock/queryTenantFieldsByBlock', data);
};

/** 公共-树字典 */
export const queryGroupTree = (data?: any) => {
  return post('/organizationalGroup/queryGroupTree', data, {
    customHost: 'MossSmarthr',
    customService: 'MossSmarthr'
  });
};

/** 公共-字典 */
export const queryExtraMetaMapList = (data?: any) => {
  return post(`/tenantDataDicType/queryExtraMetaMapList?appointTenantId=${data?.tenantId || ''}`, data);
};

/** 公共-地区字典 */
export const queryAreaDictionary = (data?: any) => {
  return post('/tenantDataDicType/queryDictTreeList', data);
};
