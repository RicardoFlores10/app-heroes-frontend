import { RouterProvider } from "react-router";
import { appRouter } from "./router/app.router";

import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { HeroesFavoritosProvider } from "./heroes/context/HeroesFavoritosContext";


const queryClient = new QueryClient();

export const HeroesApp = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <HeroesFavoritosProvider>
                <RouterProvider router={appRouter}></RouterProvider>
                <ReactQueryDevtools initialIsOpen={false} />
            </HeroesFavoritosProvider>
        </QueryClientProvider>
    );
}