// store.ts
import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { GenericApi } from "./api";
import authSlice from "./slices/auth.slice";
import notifyReducer from "./slices/notify.slice";
import notificationReducer from "./slices/notification.slice";

const store = configureStore({
  reducer: {
    [GenericApi.reducerPath]: GenericApi.reducer,
    [authSlice.name]: authSlice.reducer,
    notify: notifyReducer,
    notification: notificationReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore RTK Query cache paths with ArrayBuffer
        ignoredActions: [
          "api/executeQuery/fulfilled",
          "api/executeMutation/fulfilled",
        ],
        ignoredPaths: ["api.queries", "api.mutations"],
      },
    }).concat(GenericApi.middleware),
  devTools: true,
});

export type StoreModel = ReturnType<typeof store.getState>;
setupListeners(store.dispatch);
export type AppDispatch = typeof store.dispatch;
export default store;
