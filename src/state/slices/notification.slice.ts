import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface NotificationState {
  count: number;
  items: any[];
  [key: string]: any;
}

const initialState: NotificationState = {
  count: 0,
  items: [],
};

const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    setNotificationCount: (state, action: PayloadAction<number>) => {
      state.count = action.payload;
    },
    incrementNotificationCount: (state) => {
      state.count += 1;
    },
    decrementNotificationCount: (state) => {
      state.count = Math.max(0, state.count - 1);
    },
    clearNotifications: (state) => {
      state.count = 0;
      state.items = [];
    },
  },
});

export const { 
  setNotificationCount, 
  incrementNotificationCount, 
  decrementNotificationCount, 
  clearNotifications 
} = notificationSlice.actions;
export default notificationSlice.reducer;
