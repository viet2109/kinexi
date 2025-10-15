import authReducer from "@/features/auth/slices/authSlice";
import { combineReducers } from "@reduxjs/toolkit";

const rootReducer = combineReducers({
  auth: authReducer,
});

export default rootReducer;
