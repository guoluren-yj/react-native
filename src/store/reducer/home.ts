import { PayloadAction, createSlice } from '@reduxjs/toolkit';

export interface UserState {
  homeFilter: {
    userType: any[]; // 指定人员查询类型
    taskStatus: any[]; //任务状态
    searchUserIds: any[]; // 搜索指定人员
    groupCodes: any[]; // 指定部门
  };
}

export const UserSlice = createSlice({
  name: 'home',
  initialState: {
    homeFilter: {
      userType: [],
      taskStatus: [],
      searchUserIds: [],
      groupCodes: []
    }
  } as UserState,
  reducers: {
    setHomeFilter: (state, action: PayloadAction<any>) => {
      state.homeFilter = action.payload;
    }
  }
});

export const { setHomeFilter } = UserSlice.actions;

export default UserSlice.reducer;
