import { PayloadAction, createSlice } from '@reduxjs/toolkit';

export interface UserState {
  user: {
    userInfo: any;
    companyInfo: any;
  };
}

export const UserSlice = createSlice({
  name: 'userInfo',
  initialState: {
    user: {
      userInfo: {},
      companyInfo: {}
    }
  } as UserState,
  reducers: {
    setUserInfo: (state, action: PayloadAction<any>) => {
      state.user = action.payload;
    }
  }
});

export const { setUserInfo } = UserSlice.actions;

export default UserSlice.reducer;
