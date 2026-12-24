import { createSlice } from "@reduxjs/toolkit";

export const CartItemSlice = createSlice({

   name: "cart",
   initialState: {
      cart: [],
      

   },
   reducers: {
      addToCart: (state, action) => {
         const existingItem = state.cart.find((item) => item.id === action.payload.id)
         if (existingItem) {
            existingItem.quantity += action.payload.quantity
         } else {
            state.cart.push({ ...action.payload, quantity: action.payload.quantity })
         }
      },

      removeFromCart: (state, action) => {
         const removeItem = state.cart.filter((item) => item.id !== action.payload.id)
         state.cart = removeItem
      },

      incrementCartQty: (state, action) => {
         const cartItem = state.cart.find((item) => item.id === action.payload)
         if (cartItem) {
            cartItem.quantity += 1
         }
      },

      decrementCartQty: (state, action) => {
         const cartItem = state.cart.find((item) => item.id === action.payload)
         if (cartItem && cartItem.quantity > 1) {
            cartItem.quantity -= 1
         }
      },
      
      // setting quanity based on the input field 
      incrementQty: (state, action) => {
            const cartItem = state.cart.find((item)=> item.id === action.payload.id)
            const qty = action.payload.quantity;
            if (cartItem && Number.isInteger(qty) && qty > 0) {
               cartItem.quantity = qty
            }
      }
   }
})
export const {
   addToCart,
   removeFromCart,
   incrementCartQty,
   decrementCartQty,
   incrementQty,
} = CartItemSlice.actions
export default CartItemSlice.reducer