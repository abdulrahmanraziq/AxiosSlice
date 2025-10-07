import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import AxiosService from "../services/AxiosServices";
import ApiRoutes from "../router/ApiRoutes";

interface UserSignUpPayload {
  firstName: string;
  lastName: string;
  mail: string;
  mobile: string;
  password: string;
  role: string;
}

interface UserSignUpResponse {
  firstName: string;
  lastName: string;
  mail: string;
  mobile: string;
  role: string;
  status: boolean;
  createdAt: Date;
}

interface ApiResponse {
  message: string;
  users: UserSignUpResponse;
}

interface UserState {
  loading: boolean;
  user: ApiResponse | null;
  error: string | null;
}

// ✅ Async thunk
export const userSignData = createAsyncThunk<
  ApiResponse,
  UserSignUpPayload,
  { rejectValue: string }
>(
  "user/sign",
  async ({ firstName, lastName, mail, mobile, password, role }, { rejectWithValue }) => {
    try {
      // ⚡ FIX: only one generic, AxiosService already unwraps .data
      const response = await AxiosService.post<ApiResponse>(
        ApiRoutes.SIGN_UP.path,
        { firstName, lastName, mail, mobile, password, role },
        { authenticate: ApiRoutes.SIGN_UP.auth }
      );

      console.log("response:", response);
      return response as unknown as ApiResponse; // already ApiResponse
    } catch (error: any) {
      console.error("Signup error:", error);
      return rejectWithValue(error?.message || "Failed to sign up");
    }
  }
);

// ✅ Initial state
const initialState: UserState = {
  user: null,
  loading: false,
  error: null,
};

// ✅ Slice
const signInSlice = createSlice({
  name: "signIn",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(userSignData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(userSignData.fulfilled, (state, action) => {
        console.log("fulfilled:", action.payload);
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(userSignData.rejected, (state, action) => {
        console.log("rejected:", action.payload);
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const signInReducer = signInSlice.reducer;
