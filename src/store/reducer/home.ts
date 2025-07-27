import { PayloadAction, createSlice } from '@reduxjs/toolkit';

type HomeState = {
  homeFilter: {
    userType: any[]; // 指定人员查询类型
    taskStatus: any[]; //任务状态
    searchUserIds: any[]; // 搜索指定人员
    groupCodes: any[]; // 指定部门
  };
};

export const homeSlice = createSlice({
  name: 'home',
  initialState: {
    homeFilter: {
      userType: [],
      taskStatus: [],
      searchUserIds: [],
      groupCodes: []
    }
  } as HomeState,
  reducers: {
    setHomeFilter: (state, action: PayloadAction<any>) => {
      state.homeFilter = action.payload;
    }
  }
});

export const { setHomeFilter } = homeSlice.actions;

export default homeSlice.reducer;
