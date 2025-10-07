import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import AxiosService from "../services/AxiosServices";
import ApiRoutes from "../router/ApiRoutes";


export interface UserDatApiResponse {
    _id:string;
    firstName:string;
    lastName:string;
    mail:string;
    mobile:string;
    password:string;
    role:string;
    status:boolean;
    createdAt:Date;
}

export interface UserDataResponse {
    message:string;
    user:UserDatApiResponse
}

interface UserState {
  loading: boolean;
    user: UserDataResponse | null;
  error: string | null;
}

export const getUserData = createAsyncThunk<UserDataResponse, void, { rejectValue: string }>(
  "user/getData",
  async (_, { rejectWithValue }) => {
    try {
      const response = await AxiosService.get<UserDataResponse>(ApiRoutes.GET_DATA.path, {
        authenticate: ApiRoutes.GET_DATA.auth,
      });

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
    loading:false,
    user:null,
    error:null
}

const dashboardSlice = createSlice({
    name:"dashboard",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getUserData.pending, (state) => {
            state.loading = true;
            state.error = null;
        }).addCase(getUserData.fulfilled, (state, action) => {
            state.loading = false;
            state.user = action.payload;
        }).addCase(getUserData.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        })
    }
})

export const dashboardReducer = dashboardSlice.reducer;