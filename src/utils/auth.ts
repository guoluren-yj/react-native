import { StorageKeys, getStorage, setStorage } from '@/utils/storage';

/** 本地token */
const localToken = '';

/** 本地cid */
const localCid = '';

/** 本地cid */
const localTenantId = '';

let TOKEN_CODE = '';
let CID_CODE = '';
let TENANT_ID_CODE = '';
let APP_FIRST = '';

export const initAuth = async () => {
  try {
    const [appFirst, token, cid, tenantId] = await Promise.all([
      getStorage<string>(StorageKeys.AppFirst),
      getStorage<string>(StorageKeys.Token),
      getStorage<string>(StorageKeys.Cid),
      getStorage<string>(StorageKeys.TenantId)
    ]);
    APP_FIRST = appFirst ?? '';
    TOKEN_CODE = (tenantId && token) ?? ''; // 只有tenantId 有值 才会有token
    CID_CODE = cid ?? '';
    TENANT_ID_CODE = tenantId ?? '';
    if (!(APP_FIRST && TOKEN_CODE && CID_CODE && TENANT_ID_CODE)) {
      return Promise.reject();
    }
    return {
      appFirst,
      token,
      cid,
      tenantId
    };
  } catch (error) {
    return Promise.reject();
  }
};

export const getFirst = () => {
  return APP_FIRST;
};

export const setFirst = async (code: any) => {
  APP_FIRST = code;
  await setStorage(StorageKeys.AppFirst, code);
};

export const setToken = async (code: any) => {
  TOKEN_CODE = code;
  await setStorage(StorageKeys.Token, code);
};

export const getToken = () => {
  if (localToken) {
    return localToken;
  }
  return TOKEN_CODE;
};

export const setCid = async (code: any) => {
  CID_CODE = code;
  await setStorage(StorageKeys.Cid, code);
};

export const getCid = () => {
  if (localCid) {
    return localCid;
  }
  return CID_CODE;
};

export const setTenantId = async (code: any) => {
  TENANT_ID_CODE = code;
  await setStorage(StorageKeys.TenantId, code);
};

export const getTenantId = () => {
  if (localTenantId) {
    return localTenantId;
  }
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
