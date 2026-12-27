import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {Product} from "@/features/commerce/models/products_response/ProductsResponse.ts";
import {getWishlist, removeFromWishlist} from "@/features/wishlist/api/WishlistApis.ts";

const initialState = {
    products: [] as Product[],
    loading: false,
}

export const getWishlistThunk = createAsyncThunk("wishlist/get", () => getWishlist())

export const removeFromWishlistThunk = createAsyncThunk("wishlist/remove", async (productId: string) => {
    await removeFromWishlist(productId)
    return productId
})

const wishlistSlice = createSlice({
    name: "wishlist",
    initialState,
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(getWishlistThunk.pending, state => {
                state.loading = true
            })
            .addCase(getWishlistThunk.fulfilled, (state, action) => {
                state.loading = false
                state.products = action.payload
            })
            .addCase(getWishlistThunk.rejected, state => {
                state.loading = false
            })
            .addCase(removeFromWishlistThunk.fulfilled, (state, action) => {
                state.products = state.products.filter(p => p.id !== action.payload)
            })
    }
})

export default wishlistSlice.reducer
