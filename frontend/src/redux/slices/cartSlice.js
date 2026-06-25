import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  totalAmount: 0,
  totalItems: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const newItem = action.payload;
      const existingItem = state.items.find((item) => item.id === newItem.id);
      
      if (!existingItem) {
        state.items.push({
          ...newItem,
          quantity: 1,
        });
      } else {
        existingItem.quantity++;
      }
      
      state.totalAmount += newItem.price;
      state.totalItems++;
    },
    removeFromCart(state, action) {
      const id = action.payload;
      const existingItem = state.items.find(item => item.id === id);
      
      if (existingItem) {
        state.totalAmount -= existingItem.price * existingItem.quantity;
        state.totalItems -= existingItem.quantity;
        state.items = state.items.filter(item => item.id !== id);
      }
    },
    updateQuantity(state, action) {
      const { id, amount } = action.payload;
      const item = state.items.find(item => item.id === id);
      if (item) {
        const difference = amount - item.quantity;
        item.quantity = amount;
        state.totalItems += difference;
        state.totalAmount += difference * item.price;
      }
    },
    clearCart(state) {
      state.items = [];
      state.totalAmount = 0;
      state.totalItems = 0;
    }
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
