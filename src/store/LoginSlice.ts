import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import AxiosService from "../services/AxiosServices";
import ApiRoutes from "../router/ApiRoutes";

interface UserLoginPayload {
    mail:string;
    password:string;
}

interface UserLoginApiResponse{
    message:string;
    token:string;
    role:string;
    name:string;
    mail:string;
}

interface UserState {
  loading: boolean;
  user: UserLoginApiResponse | null;
  error: string | null;
}



export const userLogin = createAsyncThunk<UserLoginApiResponse, UserLoginPayload, { rejectValue: string }>(
  "user/login",
  async ({ mail, password }, { rejectWithValue }) => {
    try {
      const response = await AxiosService.post<UserLoginApiResponse, UserLoginApiResponse>(
        ApiRoutes.LOGIN.path,
        { mail, password },
        { authenticate: ApiRoutes.LOGIN.auth }
      );
      return response;
    } catch (error) {
      if (error instanceof Error) {
        console.log(error);
        return rejectWithValue(error.message || "Failed to fetch user data");
      }
      return rejectWithValue("Unknown error");
    }
  }
);

let initialState: UserState = {
  loading: false,
  user: null,
  error: null,
};

const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(userLogin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(userLogin.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.user = action.payload;
      })
      .addCase(userLogin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const loginInReducer = loginSlice.reducer;