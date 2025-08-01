import { PayloadAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { mergeTheme, setMergeTheme } from '@/theme';

import { getClientUserInfo, getUserFunctionList, queryConfig } from '@/services/user';

type UserState = {
  userInfo: any;
  companyInfo: any;
  tenantInfo: any;
  businessParameters: any;
  functionCodeList: any;
};

export const userSlice = createSlice({
  name: 'user',
  initialState: {
    userInfo: {},
    companyInfo: {},
    tenantInfo: {},
    businessParameters: {},
    functionCodeList: []
  } as UserState,
  reducers: {
    setUserInfo: (state, action: PayloadAction<any>) => {
      state.userInfo = action.payload || {};
    },
    setCompanyInfo: (state, action: PayloadAction<any>) => {
      state.companyInfo = action.payload || {};
    },
    setTenantInfo: (state, action: PayloadAction<any>) => {
      state.tenantInfo = action.payload || {};
    },
    setBusinessParameters: (state, action: PayloadAction<any>) => {
      state.businessParameters = action.payload || {};
    },
    setFunctionCodeList: (state, action: PayloadAction<any>) => {
      state.functionCodeList = action.payload || {};
    },
    resetUserInfo: (state) => {
      state.userInfo = {};
      state.companyInfo = {};
      state.tenantInfo = {};
      state.businessParameters = {};
      state.functionCodeList = [];
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getUserInfo.fulfilled, (state, action) => {
      const info = action.payload || {};
      state.userInfo = {
        userName: info?.userName,
        userId: info?.userId,
        nickName: info?.nickName,
        profilePicture: info?.profilePicture,
        gender: info?.gender,
        loginAccount: info?.loginAccount
      };
      state.companyInfo = {
        companyId: info?.companyId,
        companyName: info?.companyName,
        companyLogo: info?.companyLogo
      };
      state.tenantInfo = {
        tenantId: info?.tenantId,
        tenantName: info?.tenantName,
        logoUrl: info?.logoUrl,
        themeColor: info?.themeColor
      };
    });
    builder.addCase(getQueryConfig.fulfilled, (state, action) => {
      state.businessParameters = action.payload || {};
    });
    builder.addCase(getQueryFunctionCodeList.fulfilled, (state, action) => {
      state.functionCodeList = action.payload || {};
    });
  }
});

/** 获取用户信息 */
export const getUserInfo = createAsyncThunk<UserState['userInfo']>('user/getUserInfo', async () => {
  const res = await getClientUserInfo();
  const result = res?.data ?? {};
  setMergeTheme({
    primary_button_fill: result.themeColor ?? mergeTheme.colorBrand6,
    brand_primary: result.themeColor ?? mergeTheme.colorBrand6
  });
  return result;
});

/** 获取用户业务配置 */
export const getQueryConfig = createAsyncThunk<UserState['businessParameters']>('user/getQueryConfig', async () => {
  const res = await queryConfig();
  return res?.data?.extra ?? {};
});

/** 获取用户功能权限配置 */
export const getQueryFunctionCodeList = createAsyncThunk<UserState['functionCodeList']>(
  'user/getQueryFunctionList',
  async () => {
    const res = await getUserFunctionList();
    return res?.data?.records ?? [];
  }
);

export const { resetUserInfo, setUserInfo, setBusinessParameters, setCompanyInfo, setTenantInfo, setFunctionCodeList } =
  userSlice.actions;

export default userSlice.reducer;
