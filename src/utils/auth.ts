import { StorageKeys, getStorage, setStorage } from '@/utils/storage';

/** 本地token */
const localToken =
  process.env.TARO_APP_ENV === 'development'
    ? '209157.eyJhbGciOiJIUzI1NiJ9.eyJhcHBpZCI6IjEzMDAxIiwiZXhwIjoxNzU0MTgzMjUzLCJ1c2VyaWQiOiIyMDkxNTcifQ.gq6mnUeB7WqBaR405ImjSEyOw2EUtLR6ijI70owrvDo'
    : '';
/** 本地cid */
const localCid = process.env.TARO_APP_ENV === 'development' ? '288572' : '';

/** 本地cid */
const localTenantId = process.env.TARO_APP_ENV === 'development' ? '11' : '';

let TOKEN_CODE = '';
let CID_CODE = '';
let TENANT_ID_CODE = '';

export const initAuth = async (callback: () => void) => {
  TOKEN_CODE = await getStorage<string>(StorageKeys.Token);
  CID_CODE = await getStorage<string>(StorageKeys.Cid);
  TENANT_ID_CODE = await getStorage<string>(StorageKeys.TenantId);
  callback();
};

export const setToken = async (code: any) => {
  TOKEN_CODE = code;
  await setStorage(StorageKeys.Token, code);
};

export const getToken = () => {
  // return localToken || TOKEN_CODE;
  return TOKEN_CODE;
};

export const setCid = async (code: any) => {
  CID_CODE = code;
  await setStorage(StorageKeys.Cid, code);
};

export const getCid = () => {
  // return localCid || CID_CODE;
  return CID_CODE;
};

export const setTenantId = async (code: any) => {
  TENANT_ID_CODE = code;
  await setStorage(StorageKeys.TenantId, code);
};

export const getTenantId = () => {
  // return localTenantId || TENANT_ID_CODE;
  return TENANT_ID_CODE;
};

/** 格式化用户信息 */
export const formatUserInfo = (info: any) => {
  if (!info) {
    return null;
  }
  return {
    /** 会员域用户Id */
    userId: info.userId,
    /** 用户表主键Id */
    pId: info.id,
    /** 用户姓名 */
    name: info.name,
    /** 性别 */
    gender: info.gender,
    /** 手机 */
    phone: info.phone,
    /** 身份证号 */
    cardCode: info.cardCode
  };
};

/** 格式化公司信息 */
export const formatCompanyInfo = (info: any) => {
  if (!info) {
    return null;
  }
  return {
    /** 公司id */
    companyId: info.companyId,
    /** 公司名称 */
    name: info.name,
    /** 公司logo */
    companyLogo: info.companyLogo,
    /** 公司超管id */
    superUserId: info.superUserId,
    /** 公司类型 */
    companyType: info.companyType
  };
};
