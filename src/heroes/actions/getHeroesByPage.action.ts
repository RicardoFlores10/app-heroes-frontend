import { heroeApi } from "../api/heroe.api"
import type { HeroesResponse } from "../types/getHeroes.response";

const BASE_URL = import.meta.env.VITE_API_URL;

export const getHeroesByPageAction = async (
    pagina: number,
    limite: number=6,
    categoria: string='all'
): Promise<HeroesResponse> => {

    if(isNaN (pagina)) {
        pagina = 1;
    }
    if(isNaN (limite)) {
        limite = 6;
    }

    const {data} = await heroeApi.get<HeroesResponse>('/', {
        params: {
            offset: (pagina-1) * limite,
            limit: limite,
            category: categoria
        }
    });
    console.log( data );
    console.log( data.pages );
    console.log( 'ID HEROE ' + data.heroes[0].id + data.heroes[0].image);

    const heroes = data.heroes.map( (heroe) => {

        return {
            ...heroe,
            image: BASE_URL + "/images/" + heroe.image
        }
        
    } );
    
    
    return {
        ...data,
        heroes: heroes
    };
}
