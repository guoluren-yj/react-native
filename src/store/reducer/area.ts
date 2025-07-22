import { PayloadAction, createSlice } from '@reduxjs/toolkit';

export interface DictState {
  areaDict: Recordable<API.Common.DictItem[]>;
}

export const UserSlice = createSlice({
  name: 'area',
  initialState: {
    areaDict: {}
  } as DictState,
  reducers: {
    setAreaDict: (state, action: PayloadAction<any>) => {
      state.areaDict = action.payload;
    }
  }
});

export const { setAreaDict } = UserSlice.actions;

export default UserSlice.reducer;
