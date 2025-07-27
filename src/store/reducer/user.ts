import { PayloadAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { getClientUserInfo, queryConfig } from '@/services/user';

type UserState = {
  userInfo: any;
  companyInfo: any;
  businessParameters: any;
};

export const userSlice = createSlice({
  name: 'user',
  initialState: {
    userInfo: {},
    companyInfo: {},
    businessParameters: {}
  } as UserState,
  reducers: {
    setUserInfo: (state, action: PayloadAction<any>) => {
      state.userInfo = action.payload || {};
    },
    setCompanyInfo: (state, action: PayloadAction<any>) => {
      state.companyInfo = action.payload || {};
    },
    setBusinessParameters: (state, action: PayloadAction<any>) => {
      state.businessParameters = action.payload || {};
    },
    resetUserInfo: (state) => {
      state.userInfo = {};
      state.companyInfo = {};
      state.businessParameters = {};
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getUserInfo.fulfilled, (state, action) => {
      state.userInfo = action.payload || {};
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

export const { resetUserInfo, setUserInfo, setBusinessParameters, setCompanyInfo } = userSlice.actions;

export default userSlice.reducer;
