// src/store/index.ts
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    // Тут будуть інші ваші "slices", наприклад, для користувача
  },
});

// Експортуємо типи для використання в усьому додатку
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
