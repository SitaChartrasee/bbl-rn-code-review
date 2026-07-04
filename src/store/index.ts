import { logger } from 'react-native-logs'
import { combineReducers, configureStore, createSlice, Middleware } from '@reduxjs/toolkit'
import { useSelector, useDispatch } from 'react-redux'
import { persistStore, persistReducer } from 'redux-persist'
import { productReducer } from './productReducer'
import AsyncStorage from '@react-native-async-storage/async-storage'

const log = logger.createLogger()

const loggerMiddleware: Middleware = () => (next) => (action) => {
  log.info(action)
  return next(action)
}

const RootReducer = combineReducers({
  product: productReducer
})

const persistConfig = {
  key: "root",
  storage: AsyncStorage,
}

const persistedReducer = persistReducer(persistConfig, RootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({
    serializableCheck: {
      ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
    },
  }).concat(loggerMiddleware),
})

export const persistor = persistStore(store)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export const useAppSelector = useSelector.withTypes<RootState>()
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()