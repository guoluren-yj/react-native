import { PayloadAction, createSlice } from '@reduxjs/toolkit';

export interface ModalState {
  modal: {
    show: boolean;
  };
}

export const ModalSlice = createSlice({
  name: 'modalState',
  initialState: {
    modal: {
      show: false
    }
  } as ModalState,
  reducers: {
    setShowModal: (state, action: PayloadAction<{ show: boolean }>) => {
      const { show } = action.payload;
      state.modal = {
        show: show
      };
    }
  }
});

export const { setShowModal } = ModalSlice.actions;

export default ModalSlice.reducer;
