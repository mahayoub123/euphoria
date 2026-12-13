import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { AuthResponse, User, loginRequest, registerRequest } from "../api/auth";

interface AuthState {
  user: User | null;
  token: string | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null; // error code, translated in the UI
}

const initialState: AuthState = {
  user: null,
  token: localStorage.getItem("token"),
  status: "idle",
  error: null,
};

type Rejected = { rejectValue: string };

export const login = createAsyncThunk<
  AuthResponse,
  { identifier: string; password: string },
  Rejected
>("auth/login", async (body, { rejectWithValue }) => {
  try {
    return await loginRequest(body);
  } catch (e) {
    return rejectWithValue((e as Error).message);
  }
});

export const register = createAsyncThunk<
  AuthResponse,
  { username?: string; email: string; password: string; newsletter?: boolean },
  Rejected
>("auth/register", async (body, { rejectWithValue }) => {
  try {
    return await registerRequest(body);
  } catch (e) {
    return rejectWithValue((e as Error).message);
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError(state) {
      state.error = null;
      state.status = "idle";
    },
    logout(state) {
      state.user = null;
      state.token = null;
      localStorage.removeItem("token");
    },
  },
  extraReducers: (b) => {
    for (const thunk of [login, register]) {
      b.addCase(thunk.pending, (s) => {
        s.status = "loading";
        s.error = null;
      });
      b.addCase(thunk.fulfilled, (s, a) => {
        s.status = "succeeded";
        s.user = a.payload.user;
        s.token = a.payload.token;
        localStorage.setItem("token", a.payload.token);
      });
      b.addCase(thunk.rejected, (s, a) => {
        s.status = "failed";
        s.error = a.payload ?? "server_error";
      });
    }
  },
});

export const { clearError, logout } = authSlice.actions;
export default authSlice.reducer;
