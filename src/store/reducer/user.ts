import { PayloadAction, createSlice } from '@reduxjs/toolkit';

export interface UserState {
  user: {
    userInfo: any;
    companyInfo: any;
  };
  businessParameters: any;
}

export const UserSlice = createSlice({
  name: 'userInfo',
  initialState: {
    user: {
      userInfo: {},
      companyInfo: {}
    },
    businessParameters: {}
  } as UserState,
  reducers: {
    setUserInfo: (state, action: PayloadAction<any>) => {
      state.user = action.payload;
    },
    setBusinessParameters: (state, action: PayloadAction<any>) => {
      state.businessParameters = action.payload;
    }
  }
});

export const { setUserInfo, setBusinessParameters } = UserSlice.actions;

export default UserSlice.reducer;
