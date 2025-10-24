import authReducer from "@/features/auth/slices/authSlice";
import settingReducer from "@/features/setting/slices/settingSlice";
import { combineReducers } from "@reduxjs/toolkit";

const rootReducer = combineReducers({
  auth: authReducer,
  setting: settingReducer,
});

export default rootReducer;
