import { createSlice } from "@reduxjs/toolkit";

const bookingSlice = createSlice({
  name: "booking",
  initialState: {
    bike: null,
    pickup: null,
    drop: null,
    location:null,
    totalPrice: 0,
  },
  reducers: {
    setBooking: (state, action) => {
      state.bike = action.payload.bike;
      state.pickup = action.payload.pickup;
      state.drop = action.payload.drop;
      state.location = action.payload.location;
      state.totalPrice = action.payload.totalPrice;
    },
    clearBooking: (state) => {
      state.bike = null;
      state.pickup = null;
      state.drop = null;
      state.location=null;
      state.totalPrice = 0;
    },
  },
});

export const { setBooking, clearBooking } = bookingSlice.actions;
export default bookingSlice.reducer;


        