import { PayloadAction, createSlice } from '@reduxjs/toolkit';

export interface UserState {
  homeFilter: {
    pageIndex: number;
    pageSize: number;
    taskTime: string;
    userType: number | null; // 指定人员查询类型
    taskStatus: number | null; //任务状态
    userIds: string | null; // 指定人员
  };
}

export const UserSlice = createSlice({
  name: 'home',
  initialState: {
    homeFilter: {}
  } as UserState,
  reducers: {
    setHomeFilter: (state, action: PayloadAction<any>) => {
      state.homeFilter = action.payload;
    }
  }
});

export const { setHomeFilter } = UserSlice.actions;

export default UserSlice.reducer;
