import { get, post } from '@/utils/http';

/** 线索列表-筛选-获取筛选配置 */
export const queryTenantFieldsByBlock = (data?: API.Clue.QueryTenantFieldsByBlockReq) => {
  return post<API.Clue.QueryTenantFieldsByBlockRes>('/tenantFieldsBlock/queryTenantFieldsByBlock', data, {
    customHost: 'Local'
  });
};
