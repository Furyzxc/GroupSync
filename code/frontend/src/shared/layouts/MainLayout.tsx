import {Navbar} from "@/features/Navbar/Navbar.tsx";
import {Outlet} from "react-router";

export const MainLayout = () => {
    return <main>
        <Navbar />
        <Outlet />
    </main>
}
