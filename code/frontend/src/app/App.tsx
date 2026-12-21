import {RouterProvider} from "react-router";
import {router} from "./router.tsx";
import {useEffect, useState, createContext, type SetStateAction, type Dispatch, } from "react";
import {useAuthMeQuery} from "@/lib/useAuthMeQuery.ts";

interface AuthContext {
  isAuth: boolean
  setIsAuth: Dispatch<SetStateAction<boolean>>
}

export const AuthContext = createContext<AuthContext>({
  isAuth: false,
  setIsAuth:  () => {} ,
});

export const App = () => {
  const [isAuth, setIsAuth] = useState(false);

  const {isSuccess, data} = useAuthMeQuery()
  console.log(1)
  useEffect(() => {
    if (isSuccess && data?.resultCode == 0) {
      setIsAuth(true);
    }
    }, [isSuccess, data]);

  console.log(isAuth)

  return <AuthContext value={{isAuth, setIsAuth}}>;
    <RouterProvider router={router}/>
  </AuthContext>
}
