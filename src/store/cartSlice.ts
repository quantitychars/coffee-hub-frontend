// src/store/cartSlice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { type Product } from "../types";

interface CartState {
  items: Product[];
}

// Завантажуємо початковий стан з localStorage, якщо він є
const initialState: CartState = {
  items: JSON.parse(localStorage.getItem("cartItems") || "[]"),
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Дія для додавання товару
    addItem: (state, action: PayloadAction<Product>) => {
      state.items.push(action.payload);
      // Зберігаємо оновлений стан в localStorage
      localStorage.setItem("cartItems", JSON.stringify(state.items));
    },
    // Дія для видалення товару
    removeItem: (state, action: PayloadAction<string>) => {
      // Приймаємо ID товару
      state.items = state.items.filter((item) => item._id !== action.payload);
      localStorage.setItem("cartItems", JSON.stringify(state.items));
    },
    clearCart: (state) => {
      state.items = []; // Просто робимо масив порожнім
      localStorage.setItem("cartItems", JSON.stringify(state.items)); // Оновлюємо localStorage
    },
  },
});
export const { addItem, removeItem, clearCart } = cartSlice.actions;

// Експортуємо сам reducer
export default cartSlice.reducer;
