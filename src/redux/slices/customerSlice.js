// slices/customerSlice.js
import { createSlice } from "@reduxjs/toolkit";

const customerSlice = createSlice({
  name: "customer",
  initialState: { data: null },
  reducers: {
    setCustomer: (state, action) => {
      console.log("setCustomer action called with:", action.payload);
      state.data = action.payload;
      console.log("New state:", state.data);
    },
    clearCustomer: (state) => {
      console.log("clearCustomer action called");
      state.data = null;
    },
  },
});

export const { setCustomer, clearCustomer } = customerSlice.actions;
export default customerSlice.reducer;