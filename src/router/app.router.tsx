import { AdminLayout } from "@/admin/layouts/AdminLayout";
import { AdminPage } from "@/admin/pages/AdminPage";
import { HeroesLayout } from "@/heroes/layouts/HeroesLayout";
import { HeroePage } from "@/heroes/pages/heroe/HeroePage";
import { HomePage } from "@/heroes/pages/home/HomePage";
import { lazy } from "react";
import { createHashRouter } from "react-router";

const BuscarPage = lazy( () => import("@/heroes/pages/buscar/BuscarPage") );

//export const appRouter = createBrowserRouter( [
export const appRouter = createHashRouter( [
    {
        path: "/",
        element: <HeroesLayout/>,
        children: [
            {
                index: true,
                element: <HomePage/>
            },
            {
                path: "heroe/:idSlug",
                element: <HeroePage/>
            },
            {
                path: "buscar",
                element: <BuscarPage/>
            },
            {
                path: "*",
                element: <h1>404 Not found...</h1>
            }
        ]
    },
    {
        path: "/admin",
        element: <AdminLayout/>,
        children: [
            {
                index: true,
                element: <AdminPage/>
            }
        ]
    },
    {
        path: "/**",
        element: <HomePage/>
    },
] );