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
    setLoading: (state, action: PayloadAction<{ loading: boolean; name?: string }>) => {
      const { loading, name } = action.payload;
      state.loading = {
        name: name ?? 'loading',
        show: loading
      };
    }
  }
});

export const { setLoading } = UserSlice.actions;

export default UserSlice.reducer;
