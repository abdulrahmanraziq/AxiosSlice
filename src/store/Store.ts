import { configureStore } from "@reduxjs/toolkit";
import {signInReducer} from './SignSlice';
import {loginInReducer} from './LoginSlice';
import {dashboardReducer} from './DashboardSlice';

export const store = configureStore({
    reducer:{
        signIn:signInReducer,
        login:loginInReducer,
        dashboard:dashboardReducer
    }
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
