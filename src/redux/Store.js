import { configureStore } from '@reduxjs/toolkit';
import bookingReducer from './slices/bookingSlice';
import customerReducer from "./slices/customerSlice"

export const Store = configureStore({
  reducer: {
    booking: bookingReducer,
    customer: customerReducer,
  },
});
