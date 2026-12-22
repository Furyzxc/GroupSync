import {createBrowserRouter, Navigate, Outlet} from "react-router";
import {Login} from "../features/Login/Login.tsx";
import {GroupChat} from "@/features/GroupChat/GroupChat.tsx";
import {Homepage} from "@/features/Homepage/Homepage.tsx";
import {MainLayout} from "@/shared/layouts/MainLayout.tsx";
import {useContext} from "react";
import {AuthContext} from "@/app/App.tsx";
import {Projects} from "@/features/Projects/Projects.tsx";

const protectedRoutes = [
  {
    Component: Homepage,
    path: "/",
  },
  {
    Component: Projects,
    path: "/projects",
  },
  {
    Component: GroupChat,
    path: "/project/:id",
  }
]

const guestRoutes = [
  {
    Component: Login,
    path: "/login",
  }
]

export const router = createBrowserRouter([
  {
    Component: MainLayout,
    children: [
      {
        Component: GuestGuard,
        children: protectedRoutes
      },
      {
        Component: AuthGuard,
        children: guestRoutes
      },
    ]
  }
])

function GuestGuard() {
  const {isAuth} = useContext(AuthContext);

  if (!isAuth) return <Navigate to={"/login"}/>

  return <Outlet/>
}

function AuthGuard() {
  const {isAuth} = useContext(AuthContext);

  if (isAuth) return <Navigate to='/' replace/>

  return <Outlet/>
}
