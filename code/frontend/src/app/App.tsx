import {RouterProvider} from "react-router";
import {router} from "./router.tsx";
import {useEffect, useState, createContext} from "react";
import {checkAuth} from "@/lib/checkAuth.ts";


export const AuthContext = createContext({
  isAuth: false,
  // @ts-ignore
  setIsAuth: (isAuth: boolean) => {},
});

export const App = () => {
  const [isAuth, setIsAuth] = useState(false);
  useEffect(() => {
    checkAuth().then(res => {
      setIsAuth(res);
    })
  })

  return <AuthContext value={{isAuth, setIsAuth}}>;
    <RouterProvider router={router}/>
  </AuthContext>
}
