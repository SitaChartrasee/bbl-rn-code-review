import { createAsyncThunk, createSelector, createSlice } from "@reduxjs/toolkit"

export interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating: Rating
}

export interface Rating {
  rate: number
  count: number
}

const initialState: { products: Product[], productsSelected: Product | null, productFavorites: number[] } = {
  products: [],
  productsSelected: null,
  productFavorites: []
} 

const product = createSlice({
  name: 'product',
  initialState: initialState,
  reducers: {
    setProducts(state, action) {
      state.products = action.payload
    },
    setProductsSelected(state, action) {
      state.productsSelected = action.payload
    },
    setProductFavorites(state, action) {
      state.productFavorites = action.payload
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchStore.fulfilled, (state, action) => {
      state.products = action.payload
    }),
    builder.addCase(fetchStore.rejected, (state, action) => {
      state.products = []
    })
  }
})

export const productActions = product.actions

export const productReducer = product.reducer


export const fetchStore = createAsyncThunk(
  'product/setProducts',
  async () => {
    const response = await fetch('https://fakestoreapi.com/products')
    const products: Product[] = await response.json()
    return products
  }
)