import {
  NavigationMenu,
  NavigationMenuItem, NavigationMenuLink, NavigationMenuList,
  navigationMenuTriggerStyle
} from "@/components/ui/navigation-menu.tsx";
import {Link} from "react-router";


export const Navbar = () => {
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
    </NavigationMenuList>
  </NavigationMenu>
}
