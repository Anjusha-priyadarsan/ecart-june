import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: 'cartItem',
    initialState: [],
    reducers: {
        addToCart: (state, action) => {

            const existingProduct = state.find(item => item.id == action.payload.id)
            if (existingProduct) {

                existingProduct.quantity++
                existingProduct.totalPrice = existingProduct.quantity * existingProduct.price

            }
            else {
                state.push({ ...action.payload, quantity: 1, totalPrice: action.payload.price })

            }
        },
        incrementQuantity: (state, action) => {
            const existingProduct = state.find(item => item.id == action.payload)
            existingProduct.quantity++
            existingProduct.totalPrice = existingProduct.quantity * existingProduct.price


        },
        decrementQuantity: (state, action) => {
            const existingProduct = state.find(item => item.id == action.payload)
            existingProduct.quantity--
            existingProduct.totalPrice = existingProduct.quantity * existingProduct.price


        },
        removeCartItem:(state, action)=>{

            return state.filter(pro=>pro.id!=action.payload)

        },
        emptyCart:(state,action)=>{
            return []
        }


    }
})
export const { addToCart,incrementQuantity,decrementQuantity,removeCartItem ,emptyCart} = cartSlice.actions
export default cartSlice.reducer