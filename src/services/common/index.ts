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
