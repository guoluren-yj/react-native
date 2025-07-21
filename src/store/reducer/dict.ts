import { PayloadAction, createSlice } from '@reduxjs/toolkit';

export interface DictState {
  fullDict: Recordable<API.Common.DictItem[]>;
}

export const UserSlice = createSlice({
  name: 'user',
  initialState: {
    fullDict: {}
  } as DictState,
  reducers: {
    setFullDict: (state, action: PayloadAction<any>) => {
      state.fullDict = action.payload;
    }
  }
});

export const { setFullDict } = UserSlice.actions;

export default UserSlice.reducer;
