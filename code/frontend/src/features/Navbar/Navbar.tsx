import {
  NavigationMenu,
  NavigationMenuItem, NavigationMenuLink, NavigationMenuList,
  navigationMenuTriggerStyle
} from "@/components/ui/navigation-menu.tsx";
import {Link} from "react-router";
import {useLogoutMutation} from "@/features/Navbar/api.ts"
import {useContext, useEffect} from "react";
import {AuthContext} from "@/app/App.tsx";


export const Navbar = () => {
  const logout = useLogoutMutation()
  const {setIsAuth} = useContext(AuthContext)

  useEffect(() => {
    if (logout.isSuccess && logout.data.resultCode === 0) {
      setIsAuth(false);
    }
  }, [logout.isSuccess, logout.data])
  return <NavigationMenu>
    <NavigationMenuList>
      <NavigationMenuItem>
        <NavigationMenuLink
          render={<Link to="/" />}
          className={navigationMenuTriggerStyle()}
        >
          Homepage
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink
          render={<Link to="/project/1" />}
          className={navigationMenuTriggerStyle()}
        >
          Group chat
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink
          render={<Link to="/login" />}
          className={navigationMenuTriggerStyle()}
        >
          Login
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem onClick={() => logout.mutate()}>
        Logout
      </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
}
