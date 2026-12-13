import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { resetPasswordRequest } from "../api/auth";

interface PasswordState {
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}
const initialState: PasswordState = { status: "idle", error: null };

export const resetPassword = createAsyncThunk<
  void,
  { token: string; password: string },
  { rejectValue: string }
>("password/reset", async (body, { rejectWithValue }) => {
  try {
    await resetPasswordRequest(body);
  } catch (e) {
    return rejectWithValue((e as Error).message);
  }
});

const passwordSlice = createSlice({
  name: "password",
  initialState,
  reducers: { clearPasswordState: () => initialState },
  extraReducers: (b) => {
    b.addCase(resetPassword.pending, (s) => {
      s.status = "loading";
      s.error = null;
    });
    b.addCase(resetPassword.fulfilled, (s) => {
      s.status = "succeeded";
    });
    b.addCase(resetPassword.rejected, (s, a) => {
      s.status = "failed";
      s.error = a.payload ?? "server_error";
    });
  },
});

export const { clearPasswordState } = passwordSlice.actions;
export default passwordSlice.reducer;
