import {RouterProvider} from "react-router";
import {router} from "./router.tsx";
import {useEffect, useState, createContext, type SetStateAction, type Dispatch,} from "react";
import {useAuthMeQuery} from "@/features/Login/api.ts";

interface UserData {
  userId: string | null
  userEmail: string | null
}

interface AuthContext {
  isAuth: boolean
  setIsAuth: Dispatch<SetStateAction<boolean>>
  userData: UserData
  setUserData: Dispatch<SetStateAction<UserData>>
}

const INITIAL_AUTH = false
const INITIAL_USER_DATA = {
  userId: null,
  userEmail: null
}

export const AuthContext = createContext<AuthContext>({
  isAuth: INITIAL_AUTH,
  setIsAuth: () => {
  },
  userData: INITIAL_USER_DATA,
  setUserData: () => {
  },
});

export const App = () => {
  const [isAuth, setIsAuth] = useState(INITIAL_AUTH);
  const [userData, setUserData] = useState<UserData>(INITIAL_USER_DATA);

  const {isSuccess, data} = useAuthMeQuery()

  useEffect(() => {

    if (isSuccess && data?.resultCode == 0) {
      const { id, email } = data.data
      setIsAuth(true);
      setUserData({
        userId: id,
        userEmail: email
      })
    }
  }, [isSuccess, data]);


  return <AuthContext value={{isAuth, setIsAuth, userData, setUserData}}>;
    <RouterProvider router={router}/>
  </AuthContext>
}
