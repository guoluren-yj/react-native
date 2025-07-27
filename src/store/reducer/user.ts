import { PayloadAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { getClientUserInfo, queryConfig } from '@/services/user';

type UserState = {
  user: {
    userInfo: any;
    companyInfo: any;
  };
  businessParameters: any;
};

export const userSlice = createSlice({
  name: 'user',
  initialState: {
    user: {
      userInfo: {},
      companyInfo: {}
    },
    businessParameters: {}
  } as UserState,
  reducers: {
    setUserInfo: (state, action: PayloadAction<any>) => {
      state.user = action.payload || {};
    },
    resetUserInfo: (state) => {
      state.user.userInfo = {};
      state.user.companyInfo = {};
      state.businessParameters = {};
    },
    setBusinessParameters: (state, action: PayloadAction<any>) => {
      state.businessParameters = action.payload || {};
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getUserInfo.fulfilled, (state, action) => {
      state.user.userInfo = action.payload || {};
    });
    builder.addCase(getQueryConfig.fulfilled, (state, action) => {
      state.businessParameters = action.payload || {};
    });
  }
});

/** 获取用户信息 */
export const getUserInfo = createAsyncThunk('user/getUserInfo', async () => {
  const res = await getClientUserInfo();
  return res?.data ?? {};
});

/** 获取用户业务配置 */
export const getQueryConfig = createAsyncThunk('user/getQueryConfig', async () => {
  const res = await queryConfig();
  return res?.data?.extra ?? {};
});

export const { resetUserInfo, setUserInfo, setBusinessParameters } = userSlice.actions;

export default userSlice.reducer;
