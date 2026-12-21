import {createBrowserRouter} from "react-router";
import {Login} from "../features/Login/Login.tsx";
import {GroupChat} from "@/features/GroupChat/GroupChat.tsx";
import {Homepage} from "@/features/Homepage/Homepage.tsx";
import {MainLayout} from "@/shared/layouts/MainLayout.tsx";

export const router = createBrowserRouter([
  {
    Component: MainLayout,
    children: [
      {
        Component: Homepage,
        path: "/"
      },
      {
        Component: Login,
        path: "/login"
      },
      {
        Component: GroupChat,
        path: "/project/:id"
      }
    ]
  }
])
