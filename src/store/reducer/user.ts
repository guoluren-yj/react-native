import { PayloadAction, createSlice } from '@reduxjs/toolkit';

export interface UserState {
  loading: {
    name: string;
    show: boolean;
  };
}

export const UserSlice = createSlice({
  name: 'user',
  initialState: {
    loading: {
      name: 'loading',
      show: false
    }
  } as UserState,
  reducers: {
    setLoading: (state, action: PayloadAction<{ show: boolean; name?: string }>) => {
      const { show, name } = action.payload;
      state.loading = {
        name: name ?? 'loading',
        show: show
      };
    }
  }
});

export const { setLoading } = UserSlice.actions;

export default UserSlice.reducer;
