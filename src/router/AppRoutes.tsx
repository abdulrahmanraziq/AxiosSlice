import { Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";


const Login = lazy(() => import("../components/Login"));
const SignUp = lazy(() => import("../components/SignUp"));
const Dashboard = lazy(() => import("../components/Dashboard"))

const AppRoutes = [
    {
        path:'signup',
        element: (
            <Suspense fallback ={<div>Loading...</div>}>
                <SignUp/>
            </Suspense>
        )
    },
    {
        path:'login',
        element: (
            <Suspense fallback={<div>Loading...</div>}>
                <Login/>
            </Suspense>
        )
    },
    {
        path:'dashboard',
        element: (
            <Suspense fallback={<div>Loading...</div>}>
                <Dashboard/>
            </Suspense>
        )
    },
    {
        path:'*',
        element:<Navigate to="login" replace />
    }
]

export default AppRoutes;