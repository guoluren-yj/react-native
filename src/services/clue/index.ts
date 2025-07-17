import { get, post } from '@/utils/http';

/** 线索列表-筛选-获取筛选配置 */
export const queryTenantFieldsByBlock = (data?: any) => {
  return post<any>('/tenantFieldsBlock/queryTenantFieldsByBlock', data, {
    customHost: 'Local'
  });
};
