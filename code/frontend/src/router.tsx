import {createBrowserRouter} from "react-router";
import {Login} from "./features/Login/Login.tsx";


export const router = createBrowserRouter([
    {
        Component: Login,
        path: "/login",
    }
])