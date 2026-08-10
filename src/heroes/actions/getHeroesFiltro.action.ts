import { heroeApi } from "../api/heroe.api";
import type { Heroe } from "../types/heroe.interface";

const BASE_URL = import.meta.env.VITE_API_URL;

interface Filtros {
    name?: string;
    team?: string;
    category?: string;
    universe?: string;
    status?: string;
    strength?: string;
}

export const getHeroesFiltroAction = async ( props: Filtros={} ) => {
    const {name, team, category, universe, status, strength} = props;

    if(!name && !team && !category && !universe && !status && !strength) {
        return [];
    }

    const {data} = await heroeApi.get<Heroe[]>('/search', {
        params: {
            name,
            team,
            category,
            universe,
            status,
            strength,
        }
    });

    return data.map( (heroe) => {
        return {
            ...heroe,
            image: BASE_URL + "/images/" + heroe.image
        }
    } )
    
}