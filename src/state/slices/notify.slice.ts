import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface NotifyState {
  isNewMessage: boolean;
  [key: string]: any;
}

const initialState: NotifyState = {
  isNewMessage: false,
};

const notifySlice = createSlice({
  name: 'notify',
  initialState,
  reducers: {
    setNewMessage: (state, action: PayloadAction<boolean>) => {
      state.isNewMessage = action.payload;
    },
    clearNewMessage: (state) => {
      state.isNewMessage = false;
    },
  },
});

export const { setNewMessage, clearNewMessage } = notifySlice.actions;
export default notifySlice.reducer;
