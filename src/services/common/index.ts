import { get, post } from '@/utils/http';

/** 公共-获取 区块-字段 配置 */
export const queryTenantFieldsByBlock = (data?: API.Common.QueryTenantFieldsByBlockReq) => {
  return post<API.Common.QueryTenantFieldsByBlockRes>('/tenantFieldsBlock/queryTenantFieldsByBlock', data);
};

/** 公共-字典配置 */
export const queryGroupTree = (data?: API.Common.QueryTenantFieldsByBlockReq) => {
  return post<API.Common.QueryTenantFieldsByBlockRes>('/organizationalGroup/queryGroupTree', data, {
    customHost: 'MossSmarthr',
    customService: 'MossSmarthr'
  });
};

/** 公共-字典配置 */
export const queryExtraMetaMapList = (data?: API.Common.QueryTenantFieldsByBlockReq) => {
  return post<API.Common.QueryTenantFieldsByBlockRes>('/tenantDataDicType/queryExtraMetaMapList', data, {
    customHost: 'Local'
  });
};

/** 公共-地区配置 */
export const queryAreaDictionary = (data?: any) => {
  return post<API.Common.QueryTenantFieldsByBlockRes>('/tenantDataDicType/queryDictTreeList', data);
};

/** 公共-地区配置 */
export const queryConfig = (data?: any) => {
  return get<API.Common.QueryTenantFieldsByExtraRes>('/tenantConfig/queryConfig', data);
};
