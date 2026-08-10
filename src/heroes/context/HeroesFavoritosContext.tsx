import { createContext, useEffect, useState, type PropsWithChildren } from "react";
import type { Heroe } from "../types/heroe.interface";

interface HeroesFavoritos {
    // estado
    favoritos: Heroe[];
    favoritosCount: number;
    // metodos a exportar
    isFavorito: (heroe:Heroe) => boolean;
    favoritoToggle: (heroe: Heroe) => void;
}

export const HeroesFavoritosContext = createContext( {} as HeroesFavoritos );

const getFavoritosLocalStorage = (): Heroe[] => {
    const favoritos = localStorage.getItem('favoritos');
    return favoritos? JSON.parse(favoritos) : [];
}

export const HeroesFavoritosProvider = ( {children}: PropsWithChildren ) => {

    const [favoritos, setFavoritos] = useState<Heroe[]>(getFavoritosLocalStorage);

    const favoritoToggleHandler = (heroe: Heroe) => {
        const existeHeroe = favoritos.find( h => h.id === heroe.id );

        if( existeHeroe ) {
            const nuevosFavoritos = favoritos.filter( (h) => h.id !== heroe.id );
            setFavoritos( nuevosFavoritos );
            return;
        }
        setFavoritos( [...favoritos, heroe] );

    }

    useEffect(() => {
        localStorage.setItem('favoritos', JSON.stringify(favoritos) );
    }, [favoritos]);

    
    

    return (
        <HeroesFavoritosContext value={ {
            favoritos: favoritos,
            favoritosCount: favoritos.length,
            isFavorito: (heroe: Heroe) => favoritos.some( h => h.id === heroe.id ),
            favoritoToggle: favoritoToggleHandler
        }
        }>
            {children}
        </HeroesFavoritosContext>
    );
}