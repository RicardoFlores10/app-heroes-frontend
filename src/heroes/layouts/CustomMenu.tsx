
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu";
import { Link, useLocation } from "react-router";
import { cn } from "@/lib/utils";

export const CustomMenu = () => {

    const { pathname } = useLocation();
    console.log( pathname );
    
    const isActive = ( path: string ) => {
        return pathname === path;
    }

    return (
        <>
        <NavigationMenu className="py-5">
            <NavigationMenuList>
                {/* Home */}
                <NavigationMenuItem>
                    <NavigationMenuLink asChild className={ cn(isActive('/') && 'bg-slate-300 rounded-md p-2' ) }>
                        <Link to="/">Inicio</Link>
                    </NavigationMenuLink>
                </NavigationMenuItem>

                {/* Admin 
                <NavigationMenuItem>
                    <NavigationMenuLink asChild>
                        <Link to="/admin">Admin</Link>
                    </NavigationMenuLink>
                </NavigationMenuItem>*/}

                {/* Buscar */}
                <NavigationMenuItem>
                    <NavigationMenuLink asChild className={ cn(isActive('/buscar') && 'bg-slate-300 rounded-md p-2' ) }>
                        <Link to="/buscar">Buscar</Link>
                    </NavigationMenuLink>
                </NavigationMenuItem>

            </NavigationMenuList>
        </NavigationMenu>
        
        </>
    );
}