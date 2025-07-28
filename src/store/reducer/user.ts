import { PayloadAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { getClientUserInfo, queryConfig } from '@/services/user';

type UserState = {
  userInfo: any;
  companyInfo: any;
  tenantInfo: any;
  businessParameters: any;
};

export const userSlice = createSlice({
  name: 'user',
  initialState: {
    userInfo: {},
    companyInfo: {},
    tenantInfo: {},
    businessParameters: {}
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
    resetUserInfo: (state) => {
      state.userInfo = {};
      state.companyInfo = {};
      state.tenantInfo = {};
      state.businessParameters = {};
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
  }
});

/** 获取用户信息 */
export const getUserInfo = createAsyncThunk<UserState['userInfo']>('user/getUserInfo', async () => {
  const res = await getClientUserInfo();
  return res?.data ?? {};
});

/** 获取用户业务配置 */
export const getQueryConfig = createAsyncThunk<UserState['businessParameters']>('user/getQueryConfig', async () => {
  const res = await queryConfig();
  return res?.data?.extra ?? {};
});

export const { resetUserInfo, setUserInfo, setBusinessParameters, setCompanyInfo, setTenantInfo } = userSlice.actions;

export default userSlice.reducer;
