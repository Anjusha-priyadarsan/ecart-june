import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProducts=createAsyncThunk('products/fetchProducts',async()=>{
    const result=await axios.get('https://dummyjson.com/products')
    localStorage.setItem("allProducts",JSON.stringify(result.data.products ))
    return result.data.products 

})

const productSlice=createSlice({ //{actions:{serarchProducts:()=>{return {type:serarchProducts,payload:}}},reducer:()=>}
    name:'products',
    initialState:{
        loading:false,
        allProducts:[],
        dummyProducts:[],
        error:""
    },
    reducers:{
        serarchProducts:(state,action)=>{

            state.allProducts=state.dummyProducts.filter(pro=>pro.title.toLowerCase().includes(action.payload))



        }
    },
    extraReducers:(builder)=>{

        builder.addCase(fetchProducts.fulfilled,(state,action)=>{

            state.loading=false
            state.allProducts=action.payload
            state.dummyProducts=action.payload
            state.error=""

        })
         builder.addCase(fetchProducts.pending,(state,action)=>{

            state.loading=true
            state.allProducts=[]
            state.error=""

        })
         builder.addCase(fetchProducts.rejected,(state,action)=>{

            state.loading=false
            state.allProducts=[]
            state.error="api call failed"

        })

    }
})
export const {serarchProducts}=productSlice.actions
export default productSlice.reducer