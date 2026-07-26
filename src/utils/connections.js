import { createSlice } from "@reduxjs/toolkit";

const connectionSlice = createSlice({
  name: "connections",
  initialState: { allConnections: null, requestReceived: null },
  reducers: {
    addConnnections: (state, action) => {
      state.allConnections = action.payload;
    },
    removeConnections: (state) => {
      state.allConnections = null;
    },
    addRequestReceived: (state, action) => {
      state.requestReceived = action.payload;
    },
    removeRequestReceived: (state, action) => {
      console.log("action.payload is", action);

      state.requestReceived = state.requestReceived.filter(
        (r) => r.fromUserId?._id != action.payload,
      );
    },
  },
});

export const {
  addConnnections,
  removeConnections,
  addRequestReceived,
  removeRequestReceived,
} = connectionSlice.actions;
export default connectionSlice.reducer;

// Password : Test@123
//
