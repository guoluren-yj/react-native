import { get, post } from '@/utils/http';

/** 公共-筛选-获取筛选配置 */
export const queryTenantFieldsByBlock = (data?: API.Common.QueryTenantFieldsByBlockReq) => {
  return post<API.Common.QueryTenantFieldsByBlockRes>(
    '/tenantFieldsBlock/queryTenantFieldsByBlock',
    { ...data, tenantId: '1' },
    {
      customHost: 'Local'
    }
  );
};

/** 公共-字典配置 */
export const queryGroupTree = (data?: API.Common.QueryTenantFieldsByBlockReq) => {
  return post<API.Common.QueryTenantFieldsByBlockRes>(
    '/organizationalGroup/queryGroupTree',
    { ...data, tenantId: '1' },
    {
      customHost: 'MossSmarthr',
      customService: 'MossSmarthr'
    }
  );
};

/** 公共-字典配置 */
export const queryExtraMetaMapList = (data?: API.Common.QueryTenantFieldsByBlockReq) => {
  return post<API.Common.QueryTenantFieldsByBlockRes>(
    '/tenantDataDicType/queryExtraMetaMapList',
    { ...data, tenantId: '1' },
    {
      customHost: 'Local'
    }
  );
};
