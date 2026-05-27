// redux/reducer/session.ts

import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface UserSession {
  token: string;
  user?: {
    userid: string;
    email?: string;
  };
}

export interface SessionState {
  userSession: UserSession | null;
}

const initialState: SessionState = {
  userSession: null,
};

const sessionSlice = createSlice({
  name: "session",
  initialState,
  reducers: {
    setSession(state, action: PayloadAction<UserSession>) {
      state.userSession = action.payload;
    },

    clearSession(state) {
      state.userSession = null;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
  },
});

export const sessionActions = sessionSlice.actions;
export default sessionSlice.reducer;